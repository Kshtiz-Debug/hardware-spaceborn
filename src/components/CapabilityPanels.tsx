import React from 'react';
import { Cpu, Zap, Layers } from 'lucide-react';
import { VariantCapabilities } from '../data/hardwareData';

interface CapabilityPanelsProps {
  capabilities: VariantCapabilities;
  variantTitle: string;
}

export const CapabilityPanels: React.FC<CapabilityPanelsProps> = ({
  capabilities,
  variantTitle,
}) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Processing Speed */}
        <div className="flex flex-col justify-between rounded-[12px] border border-[#27272a] bg-black p-6">
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                Processing Speed
              </span>
              <Cpu className="h-4 w-4 text-[#a1a1aa]" aria-hidden="true" />
            </div>

            <div className="mb-3 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                {capabilities.processingSpeed.metric}
              </span>
              <span className="font-mono text-xs text-[#eab308] uppercase">
                {capabilities.processingSpeed.unit}
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-[#a1a1aa]">
              {capabilities.processingSpeed.summary}
            </p>
          </div>

          <ul className="space-y-2 border-t border-[#27272a] pt-4 text-xs leading-relaxed text-[#d4d4d8]">
            {capabilities.processingSpeed.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#eab308]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Efficiency */}
        <div className="flex flex-col justify-between rounded-[12px] border border-[#27272a] bg-black p-6">
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                Power &amp; Efficiency
              </span>
              <Zap className="h-4 w-4 text-[#a1a1aa]" aria-hidden="true" />
            </div>

            <div className="mb-3 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                {capabilities.efficiency.metric}
              </span>
              <span className="font-mono text-xs text-[#22c55e] uppercase">
                {capabilities.efficiency.unit}
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-[#a1a1aa]">
              {capabilities.efficiency.summary}
            </p>
          </div>

          <ul className="space-y-2 border-t border-[#27272a] pt-4 text-xs leading-relaxed text-[#d4d4d8]">
            {capabilities.efficiency.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#22c55e]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Software Stack (Pixhawk & Espressif layered reference architecture) */}
      <div className="rounded-[12px] border border-[#27272a] bg-black p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#27272a] pb-4">
          <div>
            <div className="mb-1 flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
              <Layers className="h-3.5 w-3.5 text-[#eab308]" aria-hidden="true" />
              <span>Software Stack Architecture · {variantTitle}</span>
            </div>
            <p className="text-sm text-[#a1a1aa]">
              {capabilities.softwareStack.summary}
            </p>
          </div>
          <div className="text-right font-mono">
            <div className="text-sm font-semibold text-white">
              {capabilities.softwareStack.metric}
            </div>
            <div className="text-xs text-[#eab308]">
              {capabilities.softwareStack.unit}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.softwareStack.layers.map((layer, index) => (
            <div
              key={layer.tier}
              className="flex flex-col justify-between rounded-lg border border-[#27272a] bg-[#09090b] p-4"
            >
              <div>
                <div className="mb-2 flex items-center justify-between font-mono text-[0.68rem] text-[#a1a1aa] uppercase">
                  <span>{layer.tier}</span>
                  <span className="tabular-nums">0{index + 1}</span>
                </div>
                <div className="mb-1.5 text-sm font-semibold text-white">
                  {layer.title}
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#a1a1aa]">
                {layer.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
