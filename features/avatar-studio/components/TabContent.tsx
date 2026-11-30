'use client';

import {
  buildBgKindChoices,
  buildEffectChoices,
  buildExpressionChoices,
  buildEyewearChoices,
  buildHeadwearChoices,
  buildNeckwearChoices,
  buildPoseChoices,
  buildPropChoices,
  buildSkinChoices,
  buildTiltChoices,
} from '../services/tabChoices';
import { useAvatarStore } from '../store/useAvatarStore';
import type { StudioTabId } from '../types';
import { ColorSwatches } from './ColorSwatches';
import { OptionGrid } from './OptionGrid';
import { TabSection } from './TabSection';

/** Contenu dynamique de l'onglet actif dans le panneau de personnalisation. */
export function TabContent({ tab }: { tab: StudioTabId }) {
  const config = useAvatarStore((s) => s.config);
  const setSlot = useAvatarStore((s) => s.setSlot);

  if (tab === 'corps') {
    return <TabSection title="Couleur du corps" slot="skin"><OptionGrid label="Peau" selectedValue={config.skin} choices={buildSkinChoices(config)} onSelect={(v) => setSlot('skin', v)} /></TabSection>;
  }
  if (tab === 'visage') {
    return <div className="flex flex-col gap-6"><TabSection title="Expression" slot="expression"><OptionGrid label="Expression" selectedValue={config.expression} choices={buildExpressionChoices(config)} onSelect={(v) => setSlot('expression', v)} /></TabSection><TabSection title="Inclinaison de la tête" slot="tilt"><OptionGrid label="Inclinaison" selectedValue={config.tilt} choices={buildTiltChoices(config)} onSelect={(v) => setSlot('tilt', v)} /></TabSection></div>;
  }
  if (tab === 'pose') {
    return <TabSection title="Pose des bras" slot="pose"><OptionGrid label="Pose" framing="full" selectedValue={config.pose} choices={buildPoseChoices(config)} onSelect={(v) => setSlot('pose', v)} /></TabSection>;
  }
  if (tab === 'tenue') {
    return <div className="flex flex-col gap-6"><TabSection title="Tour de cou" slot="neckwear"><OptionGrid label="Tenue" framing="full" selectedValue={config.neckwear} choices={buildNeckwearChoices(config)} onSelect={(v) => setSlot('neckwear', v)} /></TabSection><TabSection title="Couleur de tenue" slot="neckColor"><ColorSwatches label="Couleur de tenue" selected={config.neckColor} onSelect={(c) => setSlot('neckColor', c)} /></TabSection></div>;
  }
  if (tab === 'tete') {
    return <div className="flex flex-col gap-6"><TabSection title="Couvre-chef" slot="headwear"><OptionGrid label="Couvre-chef" selectedValue={config.headwear} choices={buildHeadwearChoices(config)} onSelect={(v) => setSlot('headwear', v)} /></TabSection><TabSection title="Lunettes" slot="eyewear"><OptionGrid label="Lunettes" selectedValue={config.eyewear} choices={buildEyewearChoices(config)} onSelect={(v) => setSlot('eyewear', v)} /></TabSection></div>;
  }
  if (tab === 'accessoires') {
    return <div className="flex flex-col gap-6"><TabSection title="Accessoire en main" slot="prop"><OptionGrid label="Accessoire" framing="full" selectedValue={config.prop} choices={buildPropChoices(config)} onSelect={(v) => setSlot('prop', v)} /></TabSection><TabSection title="Effets visuels" slot="effects"><OptionGrid label="Effets" selectedValue={config.effects} choices={buildEffectChoices(config)} onSelect={(v) => setSlot('effects', v)} /></TabSection></div>;
  }
  return <div className="flex flex-col gap-6"><TabSection title="Style d'arrière-plan" slot="bg"><OptionGrid label="Style de fond" selectedValue={config.bg.kind} choices={buildBgKindChoices(config)} onSelect={(kind) => setSlot('bg', { ...config.bg, kind })} /></TabSection><ColorSwatches label="Couleur principale du fond" selected={config.bg.color} onSelect={(color) => setSlot('bg', { ...config.bg, color })} /></div>;
}
