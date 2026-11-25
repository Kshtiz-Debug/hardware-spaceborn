import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { OverviewPage } from './components/OverviewPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { HARDWARE_MODULES, HardwareId } from './data/hardwareData';

export default function App() {
  const [activePage, setActivePage] = useState<'hardware' | HardwareId>('hardware');
  const [selectedVariants, setSelectedVariants] = useState<Record<HardwareId, string>>({
    hpu: HARDWARE_MODULES[0].defaultVariantId,
    fc: HARDWARE_MODULES[1].defaultVariantId,
    elio: HARDWARE_MODULES[2].defaultVariantId,
    esc: HARDWARE_MODULES[3].defaultVariantId,
  });

  const handleNavigate = (page: 'hardware' | HardwareId) => {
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
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onJumpToSection={handleJumpToSection}
      />

      <main className="flex-1">
        {activePage === 'hardware' ? (
          <OverviewPage
            selectedVariants={selectedVariants}
            onSelectVariant={handleSelectVariant}
            onOpenModule={(id) => handleNavigate(id)}
          />
        ) : (
          <ProductDetailPage
            moduleId={activePage}
            activeVariantId={selectedVariants[activePage]}
            onSelectVariant={(variantId) => handleSelectVariant(activePage, variantId)}
            onBack={() => handleNavigate('hardware')}
          />
        )}
      </main>

      <footer className="border-t border-[#27272a] bg-[#09090b] py-8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-6 text-xs text-[#a1a1aa] sm:flex-row sm:items-center md:px-8">
          <div className="flex items-center gap-3 font-mono">
            <span className="font-semibold tracking-wider text-white uppercase">
              Spaceborn
            </span>
            <span aria-hidden="true">·</span>
            <span>Autonomy Hardware Ecosystem</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            {HARDWARE_MODULES.map((mod) => (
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
