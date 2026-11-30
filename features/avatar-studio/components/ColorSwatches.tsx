'use client';

import { Check } from 'lucide-react';
import { COLOR_IDS, COLOR_PALETTE } from '@/features/avatar-engine/catalog';
import type { ColorId } from '@/features/avatar-engine/types';
import { COLOR_LABELS } from '../labels';

interface ColorSwatchesProps {
  label: string;
  selected: ColorId;
  onSelect: (color: ColorId) => void;
}

/** Palette accessible de 12 pastilles de couleur. */
export function ColorSwatches({ label, selected, onSelect }: ColorSwatchesProps) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-6 sm:grid-cols-12 gap-2">
      {COLOR_IDS.map((colorId) => {
        const active = colorId === selected;
        return (
          <button
            key={colorId}
            type="button"
            aria-label={COLOR_LABELS[colorId]}
            aria-pressed={active}
            title={COLOR_LABELS[colorId]}
            onClick={() => onSelect(colorId)}
            style={{ backgroundColor: COLOR_PALETTE[colorId] }}
            className={`h-9 w-full rounded-lg flex items-center justify-center transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5E8] ${
              active ? 'ring-2 ring-[#FAF5E8] scale-105' : 'hover:scale-105 opacity-90 hover:opacity-100'
            }`}
          >
            {active ? <Check className="w-4 h-4 text-[#11100E] drop-shadow" aria-hidden="true" /> : null}
          </button>
        );
      })}
    </div>
  );
}
