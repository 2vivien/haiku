import {
  BG_KINDS,
  EFFECT_IDS,
  EXPRESSION_IDS,
  EYEWEAR_IDS,
  HEADWEAR_IDS,
  NECKWEAR_IDS,
  POSE_IDS,
  PROP_IDS,
  SKIN_IDS,
  TILT_VALUES,
} from '@/features/avatar-engine/catalog';
import type { AvatarConfig } from '@/features/avatar-engine/types';
import type { GridChoice } from '../components/OptionGrid';
import {
  BG_KIND_LABELS,
  EFFECT_LABELS,
  EXPRESSION_LABELS,
  EYEWEAR_LABELS,
  HEADWEAR_LABELS,
  NECKWEAR_LABELS,
  POSE_LABELS,
  PROP_LABELS,
  SKIN_LABELS,
  TILT_LABELS,
} from '../labels';

function mapChoices<T extends string | number>(
  ids: readonly T[],
  labels: Record<T, string>,
  makeConfig: (id: T) => AvatarConfig,
): GridChoice<T>[] {
  return ids.map((id) => ({ value: id, label: labels[id], previewConfig: makeConfig(id) }));
}

export function buildSkinChoices(base: AvatarConfig) {
  return mapChoices(SKIN_IDS, SKIN_LABELS, (skin) => ({ ...base, skin }));
}

export function buildExpressionChoices(base: AvatarConfig) {
  return mapChoices(EXPRESSION_IDS, EXPRESSION_LABELS, (expression) => ({ ...base, expression }));
}

export function buildTiltChoices(base: AvatarConfig) {
  return mapChoices(TILT_VALUES, TILT_LABELS, (tilt) => ({ ...base, tilt }));
}

export function buildPoseChoices(base: AvatarConfig) {
  return mapChoices(POSE_IDS, POSE_LABELS, (pose) => ({ ...base, pose }));
}

export function buildNeckwearChoices(base: AvatarConfig) {
  return mapChoices(NECKWEAR_IDS, NECKWEAR_LABELS, (neckwear) => ({ ...base, neckwear }));
}

export function buildHeadwearChoices(base: AvatarConfig) {
  return mapChoices(HEADWEAR_IDS, HEADWEAR_LABELS, (headwear) => ({ ...base, headwear }));
}

export function buildEyewearChoices(base: AvatarConfig) {
  return mapChoices(EYEWEAR_IDS, EYEWEAR_LABELS, (eyewear) => ({ ...base, eyewear }));
}

export function buildPropChoices(base: AvatarConfig) {
  return mapChoices(PROP_IDS, PROP_LABELS, (prop) => ({ ...base, prop }));
}

export function buildEffectChoices(base: AvatarConfig) {
  return mapChoices(EFFECT_IDS, EFFECT_LABELS, (effects) => ({ ...base, effects }));
}

export function buildBgKindChoices(base: AvatarConfig) {
  return mapChoices(BG_KINDS, BG_KIND_LABELS, (kind) => ({ ...base, bg: { ...base.bg, kind } }));
}
