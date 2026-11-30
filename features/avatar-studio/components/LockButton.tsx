'use client';

import { Lock, LockOpen } from 'lucide-react';
import { useAvatarStore } from '../store/useAvatarStore';
import type { LockableSlot } from '../types';

interface LockButtonProps {
  slot: LockableSlot;
  label: string;
}

/** Bouton de verrouillage d'un slot pour le préserver lors des tirages aléatoires. */
export function LockButton({ slot, label }: LockButtonProps) {
  const locked = useAvatarStore((s) => Boolean(s.locks[slot]));
  const toggleLock = useAvatarStore((s) => s.toggleLock);

  return (
    <button
      type="button"
      aria-pressed={locked}
      onClick={() => toggleLock(slot)}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C] ${
        locked
          ? 'bg-[#FF9F1C]/15 text-[#FF9F1C] border border-[#FF9F1C]/40'
          : 'text-[#A99F8E] hover:text-[#FAF5E8] border border-transparent'
      }`}
    >
      {locked ? <Lock className="w-3.5 h-3.5" aria-hidden="true" /> : <LockOpen className="w-3.5 h-3.5" aria-hidden="true" />}
      {locked ? `${label} verrouillé` : 'Verrouiller'}
    </button>
  );
}
