import React, { useState } from 'react';
import { HardwareModule, HardwareVariant } from '../data/hardwareData';

interface ProductCardProps {
  module: HardwareModule;
  activeVariantId?: string;
  onSelectVariant?: (variantId: string) => void;
  onCardClick?: () => void;
  interactiveGallery?: boolean;
  fullWidth?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  module,
  activeVariantId,
  onSelectVariant,
  onCardClick,
  interactiveGallery = false,
  fullWidth = false,
}) => {
  const [localVariantId, setLocalVariantId] = useState(module.defaultVariantId);
  const currentVariantId = activeVariantId ?? localVariantId;
  const variant: HardwareVariant =
    module.variants.find((v) => v.id === currentVariantId) || module.variants[0];

  const [galleryIndex, setGalleryIndex] = useState(0);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const activeMedia =
    interactiveGallery && variant.gallery[galleryIndex]
      ? variant.gallery[galleryIndex]
      : { label: variant.title, src: variant.image, contain: variant.containImage };

  const handleVariantClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setGalleryIndex(0);
    if (onSelectVariant) {
      onSelectVariant(id);
    } else {
      setLocalVariantId(id);
    }
  };

  return (
    <div
      onClick={onCardClick}
      role={onCardClick ? 'button' : undefined}
      tabIndex={onCardClick ? 0 : undefined}
      onKeyDown={
        onCardClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onCardClick();
              }
            }
          : undefined
      }
      className={`flex flex-col overflow-hidden rounded-[12px] border border-[#27272a] bg-black transition-all duration-200 ${
        fullWidth ? 'w-full' : 'w-full max-w-[420px]'
      } ${
        onCardClick
          ? 'cursor-pointer hover:-translate-y-0.5 hover:border-[#444] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40'
          : ''
      }`}
    >
      <div className="px-6 pt-6 pb-4">
        <div className="mb-4">
          <span className="text-[0.75rem] font-bold tracking-[0.1em] text-white uppercase">
            {module.category}
          </span>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {module.variants.map((v) => {
            const isActive = v.id === variant.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={(e) => handleVariantClick(e, v.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] border border-transparent px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.05em] uppercase transition-colors ${
                  isActive
                    ? 'bg-white text-black'
                    : 'bg-[#18181b] text-[#a1a1aa] hover:text-white'
                }`}
              >
                {v.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative flex h-[260px] w-full items-center justify-center overflow-hidden border-y border-[#27272a] bg-[#0c0c0e]">
        {!imgError[activeMedia.src] ? (
          <img
            src={activeMedia.src}
            alt={`${variant.title} — ${activeMedia.label}`}
            referrerPolicy="no-referrer"
            onError={() =>
              setImgError((prev) => ({ ...prev, [activeMedia.src]: true }))
            }
            className={`h-full w-full transition-opacity duration-200 ${
              activeMedia.contain
                ? 'object-contain p-3 brightness-95 contrast-105'
                : 'object-cover brightness-90 contrast-110'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#111] px-6 text-center">
            <span className="font-mono text-xs tracking-wider text-[#a1a1aa] uppercase">
              {module.category}
            </span>
            <span className="text-base font-bold text-white">{variant.title}</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 border border-white/[0.05]" />
      </div>

      {interactiveGallery && variant.gallery.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#27272a] bg-[#070709] px-4 py-2 no-scrollbar">
          {variant.gallery.map((view, idx) => (
            <button
              key={view.src + view.label}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setGalleryIndex(idx);
              }}
              className={`cursor-pointer whitespace-nowrap shrink-0 rounded px-2.5 py-1 font-mono text-[0.68rem] transition-colors ${
                galleryIndex === idx
                  ? 'bg-[#27272a] text-white'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="mb-1 text-[1.25rem] font-bold tracking-tight text-white uppercase">
            {variant.title}
          </div>
          <div className="mb-3 text-[0.85rem] text-[#a1a1aa] capitalize">
            {variant.subtitle}
          </div>
          <p className="min-h-[42px] text-[0.85rem] leading-[1.55] text-[#a1a1aa]">
            {variant.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#27272a] pt-4 font-mono text-[0.72rem] text-[#a1a1aa] tabular-nums">
          <span className="text-white">{variant.capabilities.processingSpeed.metric} {variant.capabilities.processingSpeed.unit}</span>
          <span aria-hidden="true">·</span>
          <span>{variant.capabilities.efficiency.metric}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#eab308]">{variant.capabilities.softwareStack.metric}</span>
        </div>
      </div>
    </div>
  );
};
