import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { HardwareId, HardwareModule } from '../data/hardwareData';
import { ProductCard } from './ProductCard';
import { Card } from './ui/card';

interface OverviewPageProps {
  modules: HardwareModule[];
  selectedVariants: Record<HardwareId, string>;
  onSelectVariant: (moduleId: HardwareId, variantId: string) => void;
  onOpenModule: (moduleId: HardwareId) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  modules,
  selectedVariants,
  onSelectVariant,
  onOpenModule,
}) => {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 py-10 md:px-8 md:py-14">
      {/* Spaceborn Hardware Page Header */}
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-zinc-800/90 pb-5">
        <h2 className="text-xl font-semibold tracking-tight text-white">
          Hardware
        </h2>
        <span className="text-sm text-zinc-400">
          HPU · ELARA Flight Controllers · SB ELIO · Speed Controllers
        </span>
      </div>

      {/* Hero Section */}
      <section id="overview-hero" className="mb-14 w-full">
        <h1 className="mb-6 text-[clamp(2.25rem,4vw,3.15rem)] leading-[1.12] font-bold tracking-[-0.025em] text-white">
          Autonomy, From The Silicon Up.
        </h1>
        <p className="w-full text-base leading-relaxed text-zinc-400 md:text-lg">
          Spaceborn builds the physical foundation for autonomous machines. We design a unified
          hardware stack — from high-performance edge compute and real-time flight control to
          dual-MCU prototyping boards and intelligent motor drive. Every module is engineered to
          interoperate seamlessly across the autonomy ecosystem.
        </p>
      </section>

      {/* Core Pillars */}
      <section className="my-12 grid grid-cols-1 gap-8 border-y border-zinc-800/90 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="mb-2.5 text-sm font-semibold tracking-tight text-white">
            Edge Intelligence
          </h4>
          <p className="text-sm leading-relaxed text-zinc-400">
            Heterogeneous compute modules (CPU+GPU+NPU) delivering up to 550 TOPS for real-time
            perception, SLAM, and onboard inference.
          </p>
        </div>
        <div>
          <h4 className="mb-2.5 text-sm font-semibold tracking-tight text-white">
            Deterministic Control
          </h4>
          <p className="text-sm leading-relaxed text-zinc-400">
            Flight controllers built on STM32F7 and STM32H7 architectures to ensure sub-millisecond
            8 kHz real-time control loops.
          </p>
        </div>
        <div>
          <h4 className="mb-2.5 text-sm font-semibold tracking-tight text-white">
            Modular I/O
          </h4>
          <p className="text-sm leading-relaxed text-zinc-400">
            Dual-MCU platforms (ESP32-S3 + RP2350B) pairing wireless AI acceleration and ULP sleep
            states with programmable PIO and HDMI.
          </p>
        </div>
        <div>
          <h4 className="mb-2.5 text-sm font-semibold tracking-tight text-white">
            High-Efficiency Drive
          </h4>
          <p className="text-sm leading-relaxed text-zinc-400">
            Intelligent ESCs delivering &gt;98% power efficiency with continuous RPM, current, and
            thermal telemetry for predictive maintenance.
          </p>
        </div>
      </section>

      {/* Unified Software Stack */}
      <Card id="software-stack" className="mb-14 p-7 md:p-10">
        <div className="mb-8 w-full">
          <h3 className="mb-3 text-xl font-semibold tracking-tight text-white">
            The Unified Stack: ANSA OS &amp; DERYK
          </h3>
          <p className="mb-3 text-sm leading-relaxed text-zinc-400 md:text-base">
            Hardware is only as capable as the software that runs on it. Our modules natively
            integrate with <strong className="font-semibold text-white">ANSA OS</strong> (our
            autonomous native system architecture) and the{' '}
            <strong className="font-semibold text-white">DERYK AI Platform</strong> alongside
            industry-standard stacks including PX4, ArduPilot, ESP-IDF, and AM32.
          </p>
          <p className="text-sm leading-relaxed text-zinc-400 md:text-base">
            Telemetry flows continuously from motor controllers (ARIA ESC) and flight controllers
            (ELARA) up to the edge compute unit (HPU) — forming one deterministic, inspectable
            system rather than isolated boards.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <button
            type="button"
            onClick={() => onOpenModule('hpu')}
            className="group cursor-pointer rounded-lg border border-zinc-800 bg-gradient-to-b from-zinc-900/70 to-zinc-950 p-4 text-left transition-colors hover:border-zinc-600"
          >
            <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-white">
              <span>HPU Core / Pro</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
              />
            </div>
            <div className="text-xs leading-relaxed text-zinc-400">
              ANSA OS · DERYK · ROS 2 · TensorRT
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModule('fc')}
            className="group cursor-pointer rounded-lg border border-zinc-800 bg-gradient-to-b from-zinc-900/70 to-zinc-950 p-4 text-left transition-colors hover:border-zinc-600"
          >
            <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-white">
              <span>ELARA SB0–SB2</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
              />
            </div>
            <div className="text-xs leading-relaxed text-zinc-400">
              PX4 · ArduPilot · ChibiOS / NuttX · uORB
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModule('elio')}
            className="group cursor-pointer rounded-lg border border-zinc-800 bg-gradient-to-b from-zinc-900/70 to-zinc-950 p-4 text-left transition-colors hover:border-zinc-600"
          >
            <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-white">
              <span>SB ELIO / PRO</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
              />
            </div>
            <div className="text-xs leading-relaxed text-zinc-400">
              ESP-IDF · FreeRTOS · Pico SDK · TFLite
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModule('esc')}
            className="group cursor-pointer rounded-lg border border-zinc-800 bg-gradient-to-b from-zinc-900/70 to-zinc-950 p-4 text-left transition-colors hover:border-zinc-600"
          >
            <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-white">
              <span>ARIA / ESC 4IN1</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
              />
            </div>
            <div className="text-xs leading-relaxed text-zinc-400">
              AM32 · BLHeli_32 · Bidirectional DShot
            </div>
          </button>
        </div>
      </Card>

      {/* Component Grid */}
      <section id="ecosystem-grid" className="mb-8">
        <div className="mb-8">
          <h2 className="mb-2 text-2xl font-semibold tracking-tight text-white">
            Explore the Ecosystem
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400">
            Select any hardware module to inspect its processing speed, efficiency, software stack,
            and full technical specifications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((mod) => (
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
