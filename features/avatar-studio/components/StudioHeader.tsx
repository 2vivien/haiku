'use client';

import { Dices } from 'lucide-react';
import { useAvatarStore } from '../store/useAvatarStore';

/** Barre supérieure minimaliste en 3 zones conformes à la hiérarchie éditoriale. */
export function StudioHeader() {
  const randomize = useAvatarStore((s) => s.randomize);

  return (
    <header className="border-b border-[#2D2822] bg-[#11100E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a href="#studio" className="text-lg font-bold tracking-tight text-[#FAF5E8] whitespace-nowrap shrink-0">
          Haikuu
        </a>
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A99F8E]">
          <a href="#studio" className="hover:text-[#FAF5E8] transition-colors whitespace-nowrap shrink-0">Personnaliser</a>
          <a href="#utiliser" className="hover:text-[#FAF5E8] transition-colors whitespace-nowrap shrink-0">Exporter</a>
          <a href="#galerie" className="hover:text-[#FAF5E8] transition-colors whitespace-nowrap shrink-0">Galerie</a>
          <a href="/api/avatar?seed=alice" target="_blank" rel="noreferrer" className="hover:text-[#FAF5E8] transition-colors whitespace-nowrap shrink-0">API SVG</a>
        </nav>
        <button type="button" onClick={randomize}
          className="h-9 px-4 rounded-lg bg-[#FF9F1C] hover:bg-[#FFB03A] text-[#11100E] text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5E8]">
          <Dices className="w-4 h-4" aria-hidden="true" />
          Nouveau tirage
        </button>
      </div>
    </header>
  );
}
