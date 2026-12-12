import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { HardwareId, HardwareModule } from '../data/hardwareData';
import { ProductCard } from './ProductCard';
import { CapabilityPanels } from './CapabilityPanels';

interface ProductDetailPageProps {
  modules: HardwareModule[];
  moduleId: HardwareId;
  activeVariantId: string;
  onSelectVariant: (variantId: string) => void;
  onBack: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  modules,
  moduleId,
  activeVariantId,
  onSelectVariant,
  onBack,
}) => {
  const module = modules.find((m) => m.id === moduleId) || modules[0];
  const variant =
    module.variants.find((v) => v.id === activeVariantId) || module.variants[0];

  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 py-10 md:px-8 md:py-14">
      <button
        type="button"
        onClick={onBack}
        className="mb-10 inline-flex cursor-pointer items-center gap-2 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="h-3.5 w-3.5" />
        <span>Back to Hardware</span>
      </button>

      {/* Top Split: Interactive Card + 3-Axis Capability Breakdown */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[400px_1fr]">
        <ProductCard
          module={module}
          activeVariantId={variant.id}
          onSelectVariant={onSelectVariant}
          interactiveGallery
          fullWidth
        />

        <CapabilityPanels
          capabilities={variant.capabilities}
          variantTitle={variant.title}
        />
      </div>

      {/* Technical Specifications Table */}
      <section className="mt-12 border-t border-zinc-800/90 pt-8">
        <div className="mb-6">
          <h3 className="text-lg font-semibold tracking-tight text-white">
            Technical Specifications — {variant.title}
          </h3>
        </div>

        {variant.engineeringNote && (
          <div className="mb-6 rounded-lg border border-zinc-800 bg-zinc-900/70 p-4 text-sm leading-relaxed text-zinc-400">
            <strong className="font-semibold text-white">
              {variant.engineeringNote.title}:
            </strong>{' '}
            {variant.engineeringNote.body}
          </div>
        )}

        <div className="overflow-x-auto rounded-[10px] border border-zinc-800/90 bg-gradient-to-b from-[#111216] to-[#08090b] px-6">
          <table className="w-full border-collapse text-left">
            <tbody>
              {variant.specs.map((row) => (
                <tr key={row.label} className="border-b border-zinc-800/90 last:border-b-0">
                  <th className="w-[34%] py-4 pr-4 text-sm font-medium text-zinc-400">
                    {row.label}
                  </th>
                  <td className="py-4 text-sm font-normal text-white tabular-nums">
                    <span>{row.value}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
