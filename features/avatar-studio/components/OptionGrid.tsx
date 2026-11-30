'use client';

import type { AvatarConfig, FramingId } from '@/features/avatar-engine/types';
import { OptionThumb } from './OptionThumb';

export interface GridChoice<T extends string | number> {
  value: T;
  label: string;
  previewConfig: AvatarConfig;
}

interface OptionGridProps<T extends string | number> {
  label: string;
  selectedValue: T;
  choices: readonly GridChoice<T>[];
  framing?: FramingId;
  onSelect: (value: T) => void;
}

/** Grille de vignettes d'options accessibles au clavier. */
export function OptionGrid<T extends string | number>({
  label,
  selectedValue,
  choices,
  framing = 'bust',
  onSelect,
}: OptionGridProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5"
    >
      {choices.map((c) => (
        <OptionThumb
          key={String(c.value)}
          label={c.label}
          selected={c.value === selectedValue}
          previewConfig={c.previewConfig}
          framing={framing}
          onSelect={() => onSelect(c.value)}
        />
      ))}
    </div>
  );
}
