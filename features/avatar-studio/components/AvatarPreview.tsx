'use client';

import { motion } from 'motion/react';
import { useAvatarSvg } from '../hooks/useAvatarSvg';
import { useAvatarStore } from '../store/useAvatarStore';
import { AvatarImage } from './AvatarImage';
import { ToggleGroup } from './ToggleGroup';

/** Aperçu principal sticky (240 px) avec contrôles de cadrage, forme et transparence. */
export function AvatarPreview() {
  const config = useAvatarStore((s) => s.config);
  const options = useAvatarStore((s) => s.options);
  const setOption = useAvatarStore((s) => s.setOption);
  const svg = useAvatarSvg(config, options);

  return (
    <div className="flex flex-col items-center gap-5 rounded-xl bg-[#181613] border border-[#2D2822] p-6">
      <div className="relative flex items-center justify-center w-[240px] h-[240px] rounded-xl bg-[radial-gradient(#2D2822_1px,transparent_1px)] [background-size:12px_12px]">
        <motion.div
          key={`${config.expression}-${config.pose}-${config.tilt}-${options.framing}-${options.shape}`}
          initial={{ scale: 0.96, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          <AvatarImage svg={svg} alt={`Avatar mascotte, expression ${config.expression}`} size={240} />
        </motion.div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToggleGroup
          label="Cadrage"
          value={options.framing}
          options={[{ value: 'bust', label: 'Buste' }, { value: 'full', label: 'Corps entier' }]}
          onChange={(v) => setOption('framing', v)}
        />
        <ToggleGroup
          label="Forme"
          value={options.shape}
          options={[{ value: 'circle', label: 'Rond' }, { value: 'rounded', label: 'Arrondi' }, { value: 'square', label: 'Carré' }]}
          onChange={(v) => setOption('shape', v)}
        />
        <ToggleGroup
          label="Transparence"
          value={options.transparent ? '1' : '0'}
          options={[{ value: '0', label: 'Fond actif' }, { value: '1', label: 'Transparent' }]}
          onChange={(v) => setOption('transparent', v === '1')}
        />
      </div>
    </div>
  );
}
