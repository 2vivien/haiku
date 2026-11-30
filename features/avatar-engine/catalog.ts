/**
 * CATALOGUES APPEND-ONLY DU MOTEUR D'AVATAR.
 *
 * Règle de stabilité : ne jamais réordonner ni supprimer d'élément existant.
 * Tout ajout doit se faire uniquement en fin de tableau.
 * Une modification cassante impose une nouvelle ENGINE_VERSION.
 */

/** Version actuelle du moteur de rendu déterministe. */
export const ENGINE_VERSION = 1 as const;

/** Palette statique des traits et éléments fixes de la mascotte. */
export const STATIC_COLORS = {
  eyeDark: '#1B1B1B',
  eyeHighlight: '#FFFFFF',
  mouthInside: '#B82032',
  tongue: '#FF6F7D',
  cheeksAngry: '#FF8A3D',
  effectStroke: '#1F4E47',
  groundShadow: '#E6DFD0',
  tieDefaultShade: '#E8590C',
  creamCanvas: '#FBF7EA',
} as const;

/** Définition d'un trio de dégradé et couleur de sourcils pour une peau. */
export interface SkinPalette {
  readonly light: string;
  readonly base: string;
  readonly shade: string;
  readonly brows: string;
}

/** Liste append-only des identifiants de couleur de corps. */
export const SKIN_IDS = [
  'mangue',
  'citron',
  'menthe',
  'ciel',
  'rose',
  'lavande',
  'cacao',
  'neige',
] as const;

/** Palettes associées à chaque identifiant de peau. */
export const SKIN_PALETTES: Record<(typeof SKIN_IDS)[number], SkinPalette> = {
  mangue: { light: '#FFC22E', base: '#FFAA1D', shade: '#F28C0F', brows: '#F26B1D' },
  citron: { light: '#FFE45E', base: '#F9C80E', shade: '#E0A800', brows: '#C97B00' },
  menthe: { light: '#7AE5B8', base: '#3BCE94', shade: '#1FA872', brows: '#137A52' },
  ciel: { light: '#7CC6FE', base: '#48A9F8', shade: '#2183D8', brows: '#155E9E' },
  rose: { light: '#FF9EBB', base: '#FF6B9A', shade: '#E04677', brows: '#B82958' },
  lavande: { light: '#C8B6FF', base: '#9D84F7', shade: '#765AD9', brows: '#583EB5' },
  cacao: { light: '#B88463', base: '#946142', shade: '#6E4228', brows: '#4D2B18' },
  neige: { light: '#FFFFFF', base: '#F1EDE2', shade: '#D9D2C3', brows: '#8C8474' },
};

/** Liste append-only des expressions faciales. */
export const EXPRESSION_IDS = [
  'joyeux',
  'content',
  'cool',
  'wow',
  'confiant',
  'fache',
] as const;

/** Liste append-only des poses de bras. */
export const POSE_IDS = [
  'salut',
  'hanches',
  'pointer',
  'bras-tendu',
  'pouce',
  'poings',
] as const;

/** Liste append-only des angles d'inclinaison de tête (en degrés). */
export const TILT_VALUES = [-8, -4, 0, 4, 8] as const;

/** Liste append-only des accessoires de cou. */
export const NECKWEAR_IDS = ['cravate', 'noeud', 'echarpe', 'aucun'] as const;

/** Liste append-only des couvre-chefs. */
export const HEADWEAR_IDS = [
  'aucun',
  'casquette',
  'bonnet',
  'paille',
  'couronne',
  'casque-audio',
] as const;

/** Liste append-only des lunettes. */
export const EYEWEAR_IDS = ['aucun', 'rondes', 'soleil', 'monocle'] as const;

/** Liste append-only des objets tenus ou flottants. */
export const PROP_IDS = ['aucun', 'etoile', 'coeur', 'drapeau'] as const;

/** Liste append-only des effets visuels autour du personnage. */
export const EFFECT_IDS = ['auto', 'aucun', 'etincelles', 'vapeur', 'joie'] as const;

/** Liste append-only des styles d'arrière-plan. */
export const BG_KINDS = ['solid', 'gradient', 'rays', 'dots'] as const;

/** Liste append-only des 12 couleurs d'accessoires et de fond. */
export const COLOR_IDS = [
  'orange-vif',
  'bleu-cobalt',
  'vert-emeraude',
  'ambre-or',
  'bleu-pervenche',
  'rose-bonbon',
  'turquoise',
  'violet-amethyste',
  'corail-feu',
  'azur',
  'vert-foret',
  'prune',
] as const;

/** Correspondance entre identifiants de couleur et codes hexadécimaux validés. */
export const COLOR_PALETTE: Record<(typeof COLOR_IDS)[number], string> = {
  'orange-vif': '#FF4500',
  'bleu-cobalt': '#0079D3',
  'vert-emeraude': '#46D160',
  'ambre-or': '#FFB000',
  'bleu-pervenche': '#7193FF',
  'rose-bonbon': '#FF66AC',
  turquoise: '#00A896',
  'violet-amethyste': '#9B5DE5',
  'corail-feu': '#F4511E',
  azur: '#1E88E5',
  'vert-foret': '#43A047',
  prune: '#8E24AA',
};

/** Liste des cadrages disponibles. */
export const FRAMING_IDS = ['full', 'bust'] as const;

/** Liste des formes de découpe disponibles. */
export const SHAPE_IDS = ['square', 'rounded', 'circle'] as const;

/** Formats de sortie supportés par l'API. */
export const FORMAT_IDS = ['svg', 'png'] as const;

/** Ordre strict des couches SVG de l'arrière vers l'avant. */
export const LAYER_ORDER = [
  'background',
  'shadow',
  'arms-back',
  'legs',
  'body',
  'neckwear',
  'arms-front',
  'head-base',
  'ears',
  'cheeks',
  'brows',
  'eyes',
  'mouth',
  'eyewear',
  'headwear',
  'props',
  'effects',
] as const;
