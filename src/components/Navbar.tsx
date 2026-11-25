import React from 'react';
import { HardwareId } from '../data/hardwareData';

interface NavbarProps {
  activePage: 'hardware' | HardwareId;
  onNavigate: (page: 'hardware' | HardwareId) => void;
  onJumpToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onJumpToSection,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#27272a] bg-[#09090b]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-6 py-4 md:px-8">
        <button
          type="button"
          onClick={() => onNavigate('hardware')}
          className="cursor-pointer whitespace-nowrap shrink-0 text-left text-base font-bold tracking-[0.14em] text-white uppercase transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          Spaceborn
        </button>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              if (activePage !== 'hardware') {
                onNavigate('hardware');
                setTimeout(() => onJumpToSection('ecosystem-grid'), 40);
              } else {
                onJumpToSection('ecosystem-grid');
              }
            }}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-md border border-[#27272a] bg-[#18181b] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:border-white/40 hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            Ecosystem
          </button>
        </div>
      </div>
    </header>
  );
};
