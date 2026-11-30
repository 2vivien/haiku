'use client';

import { Download } from 'lucide-react';
import { encodeConfig } from '@/features/avatar-engine/config-code';
import { useAvatarSvg } from '../hooks/useAvatarSvg';
import { useCopy } from '../hooks/useCopy';
import { useDownload } from '../hooks/useDownload';
import { buildAvatarUrl } from '../services/buildAvatarUrl';
import { useAvatarStore } from '../store/useAvatarStore';
import { CopyField } from './CopyField';

interface OutputPanelProps {
  onNotify: (msg: string) => void;
}

/** Panneau d'intégration : URL API, balise img, code d'avatar et téléchargements SVG/PNG. */
export function OutputPanel({ onNotify }: OutputPanelProps) {
  const { seed, isCustom, config, options } = useAvatarStore();
  const svg = useAvatarSvg(config, options);
  const copyText = useCopy(onNotify);
  const { downloadSvg, downloadPng } = useDownload(onNotify);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const apiUrl = buildAvatarUrl({ seed, isCustom, config, options, format: 'svg', origin });
  const pngUrl = buildAvatarUrl({ seed, isCustom, config, options, format: 'png' });
  const imgTag = `<img src="${apiUrl}" width="${options.size}" height="${options.size}" alt="Avatar mascotte" />`;
  const avatarCode = encodeConfig(config);

  return (
    <section id="utiliser" className="flex flex-col gap-4 rounded-xl bg-[#181613] border border-[#2D2822] p-5">
      <h2 className="text-sm font-semibold text-[#FAF5E8]">Utiliser cet avatar</h2>
      <CopyField id="out-url" label="URL API" value={apiUrl} onCopy={copyText} />
      <CopyField id="out-img" label="Balise HTML" value={imgTag} onCopy={copyText} />
      <CopyField id="out-code" label="Code avatar" hint="à stocker dans ta base" value={avatarCode} onCopy={copyText} />
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <button type="button" onClick={() => downloadSvg(svg, seed)}
          className="h-10 px-4 rounded-lg bg-[#24201B] hover:bg-[#302A24] border border-[#3A332B] text-[#FAF5E8] text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]">
          <Download className="w-4 h-4" aria-hidden="true" />
          Télécharger SVG
        </button>
        <button type="button" onClick={() => downloadPng(pngUrl, seed)}
          className="h-10 px-4 rounded-lg bg-[#FF9F1C] hover:bg-[#FFB03A] text-[#11100E] text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5E8]">
          <Download className="w-4 h-4" aria-hidden="true" />
          Télécharger PNG
        </button>
      </div>
    </section>
  );
}
