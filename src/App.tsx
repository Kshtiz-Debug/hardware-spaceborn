import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { OverviewPage } from './components/OverviewPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { HARDWARE_MODULES, HardwareId, HardwareModule } from './data/hardwareData';

const VALID_IDS: HardwareId[] = ['hpu', 'fc', 'elio', 'esc'];

function getPageFromPath(pathname: string): 'hardware' | HardwareId {
  const clean = pathname.replace(/\/+$/, '');
  const match = clean.match(/^\/hardware\/(hpu|fc|elio|esc)$/);
  if (match && VALID_IDS.includes(match[1] as HardwareId)) {
    return match[1] as HardwareId;
  }
  return 'hardware';
}

export default function App() {
  const [modules, setModules] = useState<HardwareModule[]>(HARDWARE_MODULES);
  const [activePage, setActivePage] = useState<'hardware' | HardwareId>(() =>
    getPageFromPath(window.location.pathname)
  );
  const [selectedVariants, setSelectedVariants] = useState<Record<HardwareId, string>>({
    hpu: HARDWARE_MODULES[0].defaultVariantId,
    fc: HARDWARE_MODULES[1].defaultVariantId,
    elio: HARDWARE_MODULES[2].defaultVariantId,
    esc: HARDWARE_MODULES[3].defaultVariantId,
  });

  useEffect(() => {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState(null, '', '/hardware');
    }
    const onPopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const activeMod = modules.find((m) => m.id === activePage);
    document.title = activeMod
      ? `Spaceborn | Hardware — ${activeMod.category}`
      : 'Spaceborn | Hardware';
  }, [activePage, modules]);

  useEffect(() => {
    let active = true;
    fetch('/api/hardware')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.modules && Array.isArray(data.modules)) {
          setModules(data.modules);
        }
      })
      .catch(() => {
        // Fallback to bundled hardware definitions if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const handleNavigate = (page: 'hardware' | HardwareId) => {
    const targetPath = page === 'hardware' ? '/hardware' : `/hardware/${page}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectVariant = (moduleId: HardwareId, variantId: string) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [moduleId]: variantId,
    }));
  };

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="spaceborn-backdrop flex min-h-screen flex-col text-white">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onJumpToSection={handleJumpToSection}
      />

      <main className="flex-1">
        {activePage === 'hardware' ? (
          <OverviewPage
            modules={modules}
            selectedVariants={selectedVariants}
            onSelectVariant={handleSelectVariant}
            onOpenModule={(id) => handleNavigate(id)}
          />
        ) : (
          <ProductDetailPage
            modules={modules}
            moduleId={activePage}
            activeVariantId={selectedVariants[activePage]}
            onSelectVariant={(variantId) => handleSelectVariant(activePage, variantId)}
            onBack={() => handleNavigate('hardware')}
          />
        )}
      </main>

      <footer className="border-t border-zinc-800/90 bg-[#09090b]/90 py-8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-6 text-xs text-zinc-400 sm:flex-row sm:items-center md:px-8">
          <div className="flex items-center gap-3">
            <span className="font-semibold tracking-wider text-white uppercase">
              Spaceborn
            </span>
            <span aria-hidden="true">·</span>
            <span>Hardware</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {modules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleNavigate(mod.id)}
                className="cursor-pointer transition-colors hover:text-white"
              >
                {mod.category}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
