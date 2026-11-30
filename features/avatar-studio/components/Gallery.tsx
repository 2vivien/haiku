'use client';

import { RefreshCw } from 'lucide-react';
import { renderAvatarSvg } from '@/features/avatar-engine/render';
import { seedToConfig } from '@/features/avatar-engine/seed-to-config';
import { useAvatarStore } from '../store/useAvatarStore';
import { AvatarImage } from './AvatarImage';

/** Galerie de 24 avatars générés à partir de seeds distincts pour tester la variété. */
export function Gallery() {
  const gallerySeeds = useAvatarStore((s) => s.gallerySeeds);
  const currentSeed = useAvatarStore((s) => s.seed);
  const loadFromSeed = useAvatarStore((s) => s.loadFromSeed);
  const regenerateGallery = useAvatarStore((s) => s.regenerateGallery);

  return (
    <section id="galerie" className="flex flex-col gap-5 pt-8 border-t border-[#2D2822]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#FAF5E8]">Galerie haïku</h2>
          <p className="text-xs text-[#A99F8E]">24 graines poétiques déterministes prêtes à charger dans Haikuu.</p>
        </div>
        <button type="button" onClick={regenerateGallery}
          className="h-9 px-4 rounded-lg bg-[#181613] hover:bg-[#24201B] border border-[#2D2822] text-xs font-semibold text-[#FAF5E8] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]">
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          Regénérer
        </button>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-3">
        {gallerySeeds.map((seed) => {
          const cfg = seedToConfig(seed);
          const svg = renderAvatarSvg(cfg, { size: 88, framing: 'bust', shape: 'circle', transparent: false });
          return (
            <button key={seed} type="button" onClick={() => loadFromSeed(seed)} aria-pressed={seed === currentSeed}
              className="group flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[#181613] border border-[#2D2822] hover:border-[#FF9F1C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]">
              <AvatarImage svg={svg} alt={`Avatar ${seed}`} size={72} />
              <span className="text-[11px] font-mono text-[#A99F8E] group-hover:text-[#FAF5E8] truncate max-w-full">{seed}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
