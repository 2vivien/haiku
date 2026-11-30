'use client';

import { Dices } from 'lucide-react';
import { useAvatarStore } from '../store/useAvatarStore';

/** Champ d'édition du seed et bouton de tirage aléatoire (respectant les verrous). */
export function SeedBar() {
  const seed = useAvatarStore((s) => s.seed);
  const isCustom = useAvatarStore((s) => s.isCustom);
  const setSeed = useAvatarStore((s) => s.setSeed);
  const randomize = useAvatarStore((s) => s.randomize);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs text-[#A99F8E]">
        <label htmlFor="avatar-seed-input" className="font-medium text-[#FAF5E8]">
          Graine (seed)
        </label>
        <span>{isCustom ? 'Mode personnalisé (code)' : 'Déterministe via seed'}</span>
      </div>
      <div className="flex items-center gap-2">
        <input
          id="avatar-seed-input"
          type="text"
          value={seed}
          maxLength={64}
          onChange={(e) => setSeed(e.target.value)}
          placeholder="pseudo ou identifiant…"
          className="flex-1 min-w-0 h-10 rounded-lg bg-[#11100E] border border-[#2D2822] px-3 text-sm font-mono text-[#FAF5E8] placeholder:text-[#6B6356] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]"
        />
        <button
          type="button"
          onClick={randomize}
          className="h-10 px-4 rounded-lg bg-[#FF9F1C] hover:bg-[#FFB03A] text-[#11100E] text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5E8]"
        >
          <Dices className="w-4 h-4" aria-hidden="true" />
          Aléatoire
        </button>
      </div>
    </div>
  );
}
