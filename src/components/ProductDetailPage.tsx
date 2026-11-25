import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { HARDWARE_MODULES, HardwareId } from '../data/hardwareData';
import { ProductCard } from './ProductCard';
import { CapabilityPanels } from './CapabilityPanels';

interface ProductDetailPageProps {
  moduleId: HardwareId;
  activeVariantId: string;
  onSelectVariant: (variantId: string) => void;
  onBack: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  moduleId,
  activeVariantId,
  onSelectVariant,
  onBack,
}) => {
  const module =
    HARDWARE_MODULES.find((m) => m.id === moduleId) || HARDWARE_MODULES[0];
  const variant =
    module.variants.find((v) => v.id === activeVariantId) || module.variants[0];

  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 py-10 md:px-8 md:py-14">
      <button
        type="button"
        onClick={onBack}
        className="mb-10 inline-flex cursor-pointer items-center gap-2 py-2 font-mono text-[0.85rem] text-[#a1a1aa] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Ecosystem</span>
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
      <section className="mt-12 border-t border-[#27272a] pt-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-[1.1rem] font-semibold tracking-[0.05em] text-white uppercase">
            Technical Specifications · {variant.title}
          </h3>
          <span className="font-mono text-xs text-[#a1a1aa]">
            {module.category}
          </span>
        </div>

        {variant.engineeringNote && (
          <div className="mb-6 rounded-lg border border-[#ef4444]/40 bg-[#ef4444]/10 p-4 text-[0.85rem] text-[#d4d4d8]">
            <strong className="font-semibold text-white">
              {variant.engineeringNote.title}:
            </strong>{' '}
            {variant.engineeringNote.body}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <tbody>
              {variant.specs.map((row) => (
                <tr key={row.label} className="border-b border-[#27272a]">
                  <th className="w-[34%] py-3.5 pr-4 text-[0.9rem] font-medium text-[#a1a1aa]">
                    {row.label}
                  </th>
                  <td className="py-3.5 text-[0.9rem] font-normal text-white tabular-nums">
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
