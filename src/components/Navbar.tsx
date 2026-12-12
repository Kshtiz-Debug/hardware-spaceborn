import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import { HardwareId } from '../data/hardwareData';
import { Button } from './ui/button';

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
    <header className="sticky top-0 z-40 border-b border-zinc-800/90 bg-[#09090b]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-6 py-4 md:px-8">
        <button
          type="button"
          onClick={() => onNavigate('hardware')}
          className="cursor-pointer whitespace-nowrap shrink-0 text-left text-base font-bold tracking-[0.12em] text-white uppercase transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          Spaceborn
        </button>

        <div className="flex items-center gap-6 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('hardware')}
            className={`cursor-pointer whitespace-nowrap shrink-0 border-b pb-0.5 text-sm font-medium transition-colors ${
              activePage === 'hardware'
                ? 'border-white text-white'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            Hardware
          </button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              onNavigate('hardware');
              setTimeout(() => onJumpToSection('ecosystem-grid'), 40);
            }}
          >
            <FontAwesomeIcon icon={faLayerGroup} className="h-3.5 w-3.5 text-zinc-400" />
            <span>Ecosystem</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
