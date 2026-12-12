import React, { useState } from 'react';
import { Tab, TabGroup, TabList } from '@headlessui/react';
import { HardwareModule, HardwareVariant } from '../data/hardwareData';
import { Card } from './ui/card';
import { cn } from '../lib/utils';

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
  const selectedIndex = Math.max(
    0,
    module.variants.findIndex((v) => v.id === currentVariantId)
  );
  const variant: HardwareVariant = module.variants[selectedIndex] || module.variants[0];

  const [galleryIndex, setGalleryIndex] = useState(0);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const activeMedia =
    interactiveGallery && variant.gallery[galleryIndex]
      ? variant.gallery[galleryIndex]
      : { label: variant.title, src: variant.image, contain: variant.containImage };

  const handleVariantChange = (index: number) => {
    const next = module.variants[index];
    if (!next) return;
    setGalleryIndex(0);
    if (onSelectVariant) {
      onSelectVariant(next.id);
    } else {
      setLocalVariantId(next.id);
    }
  };

  return (
    <Card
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
      className={cn(
        'group relative flex flex-col overflow-hidden transition-all duration-200',
        fullWidth ? 'w-full' : 'w-full max-w-[420px]',
        onCardClick &&
          'cursor-pointer hover:-translate-y-0.5 hover:border-zinc-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40'
      )}
    >
      <div className="px-6 pt-5 pb-4">
        <TabGroup selectedIndex={selectedIndex} onChange={handleVariantChange}>
          <TabList
            className="no-scrollbar flex gap-2 overflow-x-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {module.variants.map((v) => (
              <Tab
                key={v.id}
                onClick={(e) => e.stopPropagation()}
                className={({ selected }) =>
                  cn(
                    'cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] border border-transparent px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none',
                    selected
                      ? 'bg-gradient-to-b from-white to-zinc-200 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  )
                }
              >
                {v.tabLabel}
              </Tab>
            ))}
          </TabList>
        </TabGroup>
      </div>

      <div className="relative flex h-[260px] w-full items-center justify-center overflow-hidden border-y border-zinc-800/90 bg-gradient-to-b from-[#0c0d11] to-[#060709]">
        {!imgError[activeMedia.src] ? (
          <img
            src={activeMedia.src}
            alt={`${variant.title} — ${activeMedia.label}`}
            referrerPolicy="no-referrer"
            onError={() =>
              setImgError((prev) => ({ ...prev, [activeMedia.src]: true }))
            }
            className={cn(
              'h-full w-full transition-transform duration-300',
              activeMedia.contain
                ? 'object-contain p-3 brightness-95 contrast-105'
                : 'object-cover brightness-90 contrast-110',
              onCardClick && 'group-hover:scale-[1.02]'
            )}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0b0c10] px-6 text-center">
            <span className="text-base font-semibold text-white">{variant.title}</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 border border-white/[0.04]" />
      </div>

      {interactiveGallery && variant.gallery.length > 1 && (
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-zinc-800/90 bg-[#07080a] px-4 py-2">
          {variant.gallery.map((view, idx) => (
            <button
              key={view.src + view.label}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setGalleryIndex(idx);
              }}
              className={cn(
                'cursor-pointer whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors',
                galleryIndex === idx
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-400 hover:text-white'
              )}
            >
              {view.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="mb-1 text-lg font-semibold tracking-tight text-white">
            {variant.title}
          </h3>
          <div className="mb-3 text-sm text-zinc-400">
            {variant.subtitle}
          </div>
          <p className="min-h-[42px] text-sm leading-relaxed text-zinc-400">
            {variant.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-zinc-800/90 pt-4 text-xs text-zinc-400 tabular-nums">
          <span className="font-medium text-white">
            {variant.capabilities.processingSpeed.metric}{' '}
            {variant.capabilities.processingSpeed.unit}
          </span>
          <span aria-hidden="true">·</span>
          <span>{variant.capabilities.efficiency.metric}</span>
          <span aria-hidden="true">·</span>
          <span>{variant.capabilities.softwareStack.metric}</span>
        </div>
      </div>
    </Card>
  );
};
