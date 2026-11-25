import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HARDWARE_MODULES, HardwareId } from '../data/hardwareData';
import { ProductCard } from './ProductCard';

interface OverviewPageProps {
  selectedVariants: Record<HardwareId, string>;
  onSelectVariant: (moduleId: HardwareId, variantId: string) => void;
  onOpenModule: (moduleId: HardwareId) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  selectedVariants,
  onSelectVariant,
  onOpenModule,
}) => {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 py-12 md:px-8 md:py-16">
      {/* Hero Section */}
      <section id="overview-hero" className="mb-14 max-w-[900px]">
        <h1 className="mb-6 text-[clamp(2.25rem,4vw,3.15rem)] leading-[1.1] font-bold tracking-[-0.025em] text-white text-balance">
          Autonomy, From The Silicon Up.
        </h1>
        <p className="text-[1.1rem] leading-[1.65] text-[#a1a1aa]">
          Spaceborn builds the physical foundation for autonomous machines. We design a unified
          hardware stack — from high-performance edge compute and real-time flight control to
          dual-MCU prototyping boards and intelligent motor drive. Every module is engineered to
          interoperate seamlessly across the autonomy ecosystem.
        </p>
      </section>

      {/* Core Pillars */}
      <section className="my-12 grid grid-cols-1 gap-8 border-y border-[#27272a] py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="mb-3 font-mono text-[0.85rem] tracking-[0.05em] text-[#eab308] uppercase">
            Edge Intelligence
          </h4>
          <p className="text-[0.9rem] leading-[1.6] text-[#a1a1aa]">
            Heterogeneous compute modules (CPU+GPU+NPU) delivering up to 550 TOPS for real-time
            perception, SLAM, and onboard inference.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-mono text-[0.85rem] tracking-[0.05em] text-[#eab308] uppercase">
            Deterministic Control
          </h4>
          <p className="text-[0.9rem] leading-[1.6] text-[#a1a1aa]">
            Flight controllers built on STM32F7 and STM32H7 architectures to ensure sub-millisecond
            8 kHz real-time control loops.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-mono text-[0.85rem] tracking-[0.05em] text-[#eab308] uppercase">
            Modular I/O
          </h4>
          <p className="text-[0.9rem] leading-[1.6] text-[#a1a1aa]">
            Dual-MCU platforms (ESP32-S3 + RP2350B) pairing wireless AI acceleration and ULP sleep
            states with programmable PIO and HDMI.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-mono text-[0.85rem] tracking-[0.05em] text-[#eab308] uppercase">
            High-Efficiency Drive
          </h4>
          <p className="text-[0.9rem] leading-[1.6] text-[#a1a1aa]">
            Intelligent ESCs delivering &gt;98% power efficiency with continuous RPM, current, and
            thermal telemetry for predictive maintenance.
          </p>
        </div>
      </section>

      {/* Unified Software Stack (Pixhawk-inspired hardware-to-autonomy layering) */}
      <section
        id="software-stack"
        className="mb-14 rounded-[10px] border border-[#27272a] bg-black p-7 md:p-10"
      >
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h3 className="mb-3 text-[1.35rem] font-semibold tracking-tight text-white">
              The Unified Stack: ANSA OS &amp; DERYK
            </h3>
            <p className="mb-3 text-[0.98rem] leading-[1.7] text-[#a1a1aa]">
              Hardware is only as capable as the software that runs on it. Our modules natively
              integrate with <strong className="font-semibold text-white">ANSA OS</strong> (our
              autonomous native system architecture) and the{' '}
              <strong className="font-semibold text-white">DERYK AI Platform</strong> alongside
              industry-standard stacks including PX4, ArduPilot, ESP-IDF, and AM32.
            </p>
            <p className="text-[0.98rem] leading-[1.7] text-[#a1a1aa]">
              Telemetry flows continuously from motor controllers (ARIA ESC) and flight controllers
              (ELARA) up to the edge compute unit (HPU) — forming one deterministic, inspectable
              system rather than isolated boards.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <button
            type="button"
            onClick={() => onOpenModule('hpu')}
            className="group cursor-pointer rounded-lg border border-[#27272a] bg-[#09090b] p-4 text-left transition-colors hover:border-white/30"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[0.7rem] text-[#eab308] uppercase">
              <span>Layer 04 · Edge AI</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#a1a1aa] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
            </div>
            <div className="mb-1 text-sm font-semibold text-white">HPU Core / Pro</div>
            <div className="font-mono text-xs text-[#a1a1aa]">
              ANSA OS · DERYK · ROS 2 · TensorRT
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModule('fc')}
            className="group cursor-pointer rounded-lg border border-[#27272a] bg-[#09090b] p-4 text-left transition-colors hover:border-white/30"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[0.7rem] text-[#eab308] uppercase">
              <span>Layer 03 · Flight</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#a1a1aa] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
            </div>
            <div className="mb-1 text-sm font-semibold text-white">ELARA SB0–SB2</div>
            <div className="font-mono text-xs text-[#a1a1aa]">
              PX4 · ArduPilot · ChibiOS / NuttX · uORB
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModule('elio')}
            className="group cursor-pointer rounded-lg border border-[#27272a] bg-[#09090b] p-4 text-left transition-colors hover:border-white/30"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[0.7rem] text-[#eab308] uppercase">
              <span>Layer 02 · Edge I/O</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#a1a1aa] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
            </div>
            <div className="mb-1 text-sm font-semibold text-white">SB ELIO / PRO</div>
            <div className="font-mono text-xs text-[#a1a1aa]">
              ESP-IDF · FreeRTOS · Pico SDK · TFLite
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModule('esc')}
            className="group cursor-pointer rounded-lg border border-[#27272a] bg-[#09090b] p-4 text-left transition-colors hover:border-white/30"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[0.7rem] text-[#eab308] uppercase">
              <span>Layer 01 · Propulsion</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#a1a1aa] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
            </div>
            <div className="mb-1 text-sm font-semibold text-white">ARIA / ESC 4IN1</div>
            <div className="font-mono text-xs text-[#a1a1aa]">
              AM32 · BLHeli_32 · Bidirectional DShot
            </div>
          </button>
        </div>
      </section>

      {/* Component Grid */}
      <section id="ecosystem-grid" className="mb-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="mb-1.5 text-[1.5rem] font-semibold tracking-tight text-white">
              Explore the Ecosystem
            </h2>
            <p className="text-[0.9rem] text-[#a1a1aa]">
              Select a hardware line or switch variants to inspect processing speed, efficiency, and
              software stack specifications.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {HARDWARE_MODULES.map((mod) => (
            <ProductCard
              key={mod.id}
              module={mod}
              activeVariantId={selectedVariants[mod.id]}
              onSelectVariant={(variantId) => onSelectVariant(mod.id, variantId)}
              onCardClick={() => onOpenModule(mod.id)}
              fullWidth
            />
          ))}
        </div>
      </section>
    </div>
  );
};
