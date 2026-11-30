'use client';

import { useMemo } from 'react';
import { renderAvatarSvg } from '@/features/avatar-engine/render';
import type { AvatarConfig, FramingId } from '@/features/avatar-engine/types';
import { AvatarImage } from './AvatarImage';

interface OptionThumbProps {
  label: string;
  selected: boolean;
  previewConfig: AvatarConfig;
  framing?: FramingId;
  onSelect: () => void;
}

/** Vignette cliquable affichant un mini-avatar rendu par le moteur pour prévisualiser l'option. */
export function OptionThumb({
  label,
  selected,
  previewConfig,
  framing = 'bust',
  onSelect,
}: OptionThumbProps) {
  const svg = useMemo(
    () => renderAvatarSvg(previewConfig, { size: 72, framing, shape: 'rounded', transparent: false }),
    [previewConfig, framing],
  );

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`group flex flex-col items-center gap-1.5 p-2 rounded-lg border text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C] ${
        selected
          ? 'bg-[#26211B] border-[#FF9F1C] text-[#FAF5E8]'
          : 'bg-[#14120F] border-[#2D2822] text-[#B5AB99] hover:border-[#4B4338] hover:text-[#FAF5E8]'
      }`}
    >
      <AvatarImage svg={svg} alt={label} size={64} className="rounded-md" />
      <span className="text-xs font-medium leading-tight whitespace-nowrap truncate max-w-full">
        {label}
      </span>
    </button>
  );
}
