'use client';

import { Copy } from 'lucide-react';

interface CopyFieldProps {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onCopy: (text: string, label: string) => void;
}

/** Champ de sortie en lecture seule avec bouton de copie instantanée. */
export function CopyField({ id, label, hint, value, onCopy }: CopyFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <label htmlFor={id} className="font-medium text-[#FAF5E8]">
          {label}
        </label>
        {hint ? <span className="text-[#8E8575]">{hint}</span> : null}
      </div>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="text"
          readOnly
          value={value}
          onFocus={(e) => e.currentTarget.select()}
          className="flex-1 min-w-0 h-9 rounded-lg bg-[#11100E] border border-[#2D2822] px-3 text-xs font-mono text-[#D6CEBF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]"
        />
        <button
          type="button"
          onClick={() => onCopy(value, label)}
          aria-label={`Copier ${label}`}
          className="h-9 px-3 rounded-lg bg-[#24201B] hover:bg-[#302A24] border border-[#3A332B] text-[#FAF5E8] text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]"
        >
          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          Copier
        </button>
      </div>
    </div>
  );
}
