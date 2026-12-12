import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBolt,
  faLayerGroup,
  faMicrochip,
} from '@fortawesome/free-solid-svg-icons';
import { VariantCapabilities } from '../data/hardwareData';
import { Card } from './ui/card';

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
        <Card className="flex flex-col justify-between p-6">
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold tracking-tight text-white">
                Processing Speed
              </h3>
              <FontAwesomeIcon
                icon={faMicrochip}
                className="h-4 w-4 text-zinc-400"
                aria-hidden="true"
              />
            </div>

            <div className="mb-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-white tabular-nums">
                {capabilities.processingSpeed.metric}
              </span>
              <span className="text-xs font-medium text-zinc-400">
                {capabilities.processingSpeed.unit}
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-zinc-400">
              {capabilities.processingSpeed.summary}
            </p>
          </div>

          <ul className="divide-y divide-zinc-800/80 border-t border-zinc-800/90 text-sm leading-relaxed text-zinc-400">
            {capabilities.processingSpeed.highlights.map((item) => (
              <li key={item} className="py-2.5 first:pt-3 last:pb-0">
                {item}
              </li>
            ))}
          </ul>
        </Card>

        {/* Efficiency */}
        <Card className="flex flex-col justify-between p-6">
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold tracking-tight text-white">
                Power &amp; Efficiency
              </h3>
              <FontAwesomeIcon
                icon={faBolt}
                className="h-4 w-4 text-zinc-400"
                aria-hidden="true"
              />
            </div>

            <div className="mb-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-white tabular-nums">
                {capabilities.efficiency.metric}
              </span>
              <span className="text-xs font-medium text-zinc-400">
                {capabilities.efficiency.unit}
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-zinc-400">
              {capabilities.efficiency.summary}
            </p>
          </div>

          <ul className="divide-y divide-zinc-800/80 border-t border-zinc-800/90 text-sm leading-relaxed text-zinc-400">
            {capabilities.efficiency.highlights.map((item) => (
              <li key={item} className="py-2.5 first:pt-3 last:pb-0">
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Software Stack Architecture */}
      <Card className="p-6">
        <div className="mb-5 flex flex-col justify-between gap-4 border-b border-zinc-800/90 pb-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-white">
              <FontAwesomeIcon
                icon={faLayerGroup}
                className="h-3.5 w-3.5 text-zinc-400"
                aria-hidden="true"
              />
              <span>Software Stack Architecture — {variantTitle}</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">
              {capabilities.softwareStack.summary}
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <div className="text-sm font-semibold text-white">
              {capabilities.softwareStack.metric}
            </div>
            <div className="text-xs text-zinc-400">
              {capabilities.softwareStack.unit}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.softwareStack.layers.map((layer) => (
            <div
              key={layer.tier}
              className="flex flex-col justify-between rounded-lg border border-zinc-800/90 bg-gradient-to-b from-zinc-900/60 to-zinc-950/60 p-4"
            >
              <div>
                <h4 className="mb-1.5 text-sm font-semibold text-white">
                  {layer.title}
                </h4>
                <p className="mb-3 text-xs leading-relaxed text-zinc-400">
                  {layer.detail}
                </p>
              </div>
              <div className="border-t border-zinc-800/90 pt-2 text-xs text-zinc-400">
                {layer.tier}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
