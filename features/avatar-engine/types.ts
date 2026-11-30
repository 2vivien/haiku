import type {
  BG_KINDS,
  COLOR_IDS,
  EFFECT_IDS,
  ENGINE_VERSION,
  EYEWEAR_IDS,
  EXPRESSION_IDS,
  FORMAT_IDS,
  FRAMING_IDS,
  HEADWEAR_IDS,
  NECKWEAR_IDS,
  POSE_IDS,
  PROP_IDS,
  SHAPE_IDS,
  SKIN_IDS,
  TILT_VALUES,
} from './catalog';

/** Identifiant de couleur de corps. */
export type SkinId = (typeof SKIN_IDS)[number];

/** Identifiant d'expression faciale. */
export type ExpressionId = (typeof EXPRESSION_IDS)[number];

/** Identifiant de pose des bras. */
export type PoseId = (typeof POSE_IDS)[number];

/** Angle d'inclinaison de la tête en degrés. */
export type TiltValue = (typeof TILT_VALUES)[number];

/** Identifiant d'accessoire de cou. */
export type NeckwearId = (typeof NECKWEAR_IDS)[number];

/** Identifiant de couvre-chef. */
export type HeadwearId = (typeof HEADWEAR_IDS)[number];

/** Identifiant de lunettes. */
export type EyewearId = (typeof EYEWEAR_IDS)[number];

/** Identifiant d'accessoire tenu ou flottant. */
export type PropId = (typeof PROP_IDS)[number];

/** Identifiant d'effet visuel. */
export type EffectId = (typeof EFFECT_IDS)[number];

/** Style d'arrière-plan. */
export type BgKind = (typeof BG_KINDS)[number];

/** Identifiant de couleur de la palette partagée. */
export type ColorId = (typeof COLOR_IDS)[number];

/** Mode de cadrage du personnage. */
export type FramingId = (typeof FRAMING_IDS)[number];

/** Forme de découpe finale du SVG. */
export type ShapeId = (typeof SHAPE_IDS)[number];

/** Format de sortie de l'image. */
export type FormatId = (typeof FORMAT_IDS)[number];

/** Spécification complète de l'arrière-plan. */
export interface BackgroundSpec {
  kind: BgKind;
  color: ColorId;
  color2?: ColorId;
}

/** Configuration complète et déterministe d'un avatar mascotte. */
export interface AvatarConfig {
  v: typeof ENGINE_VERSION;
  skin: SkinId;
  expression: ExpressionId;
  pose: PoseId;
  tilt: TiltValue;
  neckwear: NeckwearId;
  neckColor: ColorId;
  headwear: HeadwearId;
  eyewear: EyewearId;
  prop: PropId;
  effects: EffectId;
  bg: BackgroundSpec;
}

/** Options de rendu géométrique et de cadrage. */
export interface RenderOptions {
  size: number;
  framing: FramingId;
  shape: ShapeId;
  transparent: boolean;
}

/** Contexte partagé passé à chaque générateur de partie SVG. */
export interface PartContext {
  config: AvatarConfig;
  options: RenderOptions;
  prefix: string;
}
