import type {
  BgKind,
  ColorId,
  EffectId,
  ExpressionId,
  EyewearId,
  HeadwearId,
  NeckwearId,
  PoseId,
  PropId,
  SkinId,
  TiltValue,
} from '@/features/avatar-engine/types';
import type { StudioTabId } from './types';

export const STUDIO_TABS: readonly { id: StudioTabId; label: string }[] = [
  { id: 'corps', label: 'Corps' },
  { id: 'visage', label: 'Visage' },
  { id: 'pose', label: 'Pose' },
  { id: 'tenue', label: 'Tenue' },
  { id: 'tete', label: 'Tête' },
  { id: 'accessoires', label: 'Accessoires' },
  { id: 'fond', label: 'Fond' },
];

export const SKIN_LABELS: Record<SkinId, string> = {
  mangue: 'Mangue',
  citron: 'Citron',
  menthe: 'Menthe',
  ciel: 'Ciel',
  rose: 'Rose',
  lavande: 'Lavande',
  cacao: 'Cacao',
  neige: 'Neige',
};

export const EXPRESSION_LABELS: Record<ExpressionId, string> = {
  joyeux: 'Joyeux',
  content: 'Content',
  cool: 'Cool',
  wow: 'Émerveillé',
  confiant: 'Confiant',
  fache: 'Fâché',
};

export const POSE_LABELS: Record<PoseId, string> = {
  salut: 'Salut',
  hanches: 'Hanches',
  pointer: 'Pointer',
  'bras-tendu': 'Bras tendu',
  pouce: 'Pouce levé',
  poings: 'Poings',
};

export const TILT_LABELS: Record<TiltValue, string> = {
  [-8]: '-8°',
  [-4]: '-4°',
  0: '0°',
  4: '+4°',
  8: '+8°',
};

export const NECKWEAR_LABELS: Record<NeckwearId, string> = {
  cravate: 'Cravate',
  noeud: 'Nœud pap.',
  echarpe: 'Écharpe',
  aucun: 'Aucun',
};

export const HEADWEAR_LABELS: Record<HeadwearId, string> = {
  aucun: 'Aucun',
  casquette: 'Casquette',
  bonnet: 'Bonnet',
  paille: 'Chapeau',
  couronne: 'Couronne',
  'casque-audio': 'Casque',
};

export const EYEWEAR_LABELS: Record<EyewearId, string> = {
  aucun: 'Aucune',
  rondes: 'Rondes',
  soleil: 'Soleil',
  monocle: 'Monocle',
};

export const PROP_LABELS: Record<PropId, string> = {
  aucun: 'Aucun',
  etoile: 'Étoile',
  coeur: 'Cœur',
  drapeau: 'Drapeau',
};

export const EFFECT_LABELS: Record<EffectId, string> = {
  auto: 'Auto',
  aucun: 'Aucun',
  etincelles: 'Étincelles',
  vapeur: 'Vapeur',
  joie: 'Éclats',
};

export const BG_KIND_LABELS: Record<BgKind, string> = {
  solid: 'Uni',
  gradient: 'Dégradé',
  rays: 'Rayons',
  dots: 'Points',
};

export const COLOR_LABELS: Record<ColorId, string> = {
  'orange-vif': 'Orange vif',
  'bleu-cobalt': 'Bleu cobalt',
  'vert-emeraude': 'Vert émeraude',
  'ambre-or': 'Ambre or',
  'bleu-pervenche': 'Pervenche',
  'rose-bonbon': 'Rose bonbon',
  turquoise: 'Turquoise',
  'violet-amethyste': 'Améthyste',
  'corail-feu': 'Corail feu',
  azur: 'Azur',
  'vert-foret': 'Vert forêt',
  prune: 'Prune',
};
