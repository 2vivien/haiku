'use client';

interface ToggleOption<T extends string> {
  value: T;
  label: string;
}

interface ToggleGroupProps<T extends string> {
  label: string;
  value: T;
  options: readonly ToggleOption<T>[];
  onChange: (value: T) => void;
}

/** Sélecteur segmenté accessible au clavier pour les options de rendu. */
export function ToggleGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: ToggleGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg bg-[#11100E] p-1 border border-[#2D2822]">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C] ${
              active ? 'bg-[#FF9F1C] text-[#11100E]' : 'text-[#B5AB99] hover:text-[#FAF5E8]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
