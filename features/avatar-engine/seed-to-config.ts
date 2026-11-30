import {
  COLOR_IDS,
  ENGINE_VERSION,
  POSE_IDS,
} from './catalog';
import { createPrng, pickUniform, pickWeighted, type WeightedItem } from './prng';
import type {
  AvatarConfig,
  BgKind,
  ColorId,
  EffectId,
  ExpressionId,
  EyewearId,
  HeadwearId,
  NeckwearId,
  SkinId,
  TiltValue,
} from './types';

const SKIN_WEIGHTS: readonly WeightedItem<SkinId>[] = [
  { item: 'mangue', weight: 35 },
  { item: 'citron', weight: 10 },
  { item: 'menthe', weight: 9 },
  { item: 'ciel', weight: 10 },
  { item: 'rose', weight: 9 },
  { item: 'lavande', weight: 9 },
  { item: 'cacao', weight: 9 },
  { item: 'neige', weight: 9 },
];

const EXPRESSION_WEIGHTS: readonly WeightedItem<ExpressionId>[] = [
  { item: 'joyeux', weight: 22 },
  { item: 'content', weight: 22 },
  { item: 'confiant', weight: 22 },
  { item: 'cool', weight: 14 },
  { item: 'wow', weight: 12 },
  { item: 'fache', weight: 8 },
];

const TILT_WEIGHTS: readonly WeightedItem<TiltValue>[] = [
  { item: -8, weight: 10 },
  { item: -4, weight: 20 },
  { item: 0, weight: 40 },
  { item: 4, weight: 20 },
  { item: 8, weight: 10 },
];

const NECKWEAR_WEIGHTS: readonly WeightedItem<NeckwearId>[] = [
  { item: 'cravate', weight: 70 },
  { item: 'noeud', weight: 12 },
  { item: 'echarpe', weight: 12 },
  { item: 'aucun', weight: 6 },
];

const HEADWEAR_WEIGHTS: readonly WeightedItem<HeadwearId>[] = [
  { item: 'aucun', weight: 60 },
  { item: 'casquette', weight: 8 },
  { item: 'bonnet', weight: 8 },
  { item: 'paille', weight: 8 },
  { item: 'couronne', weight: 8 },
  { item: 'casque-audio', weight: 8 },
];

const EYEWEAR_WEIGHTS: readonly WeightedItem<EyewearId>[] = [
  { item: 'aucun', weight: 60 },
  { item: 'rondes', weight: 14 },
  { item: 'soleil', weight: 13 },
  { item: 'monocle', weight: 13 },
];

const PROP_WEIGHTS: readonly WeightedItem<AvatarConfig['prop']>[] = [
  { item: 'aucun', weight: 60 },
  { item: 'etoile', weight: 14 },
  { item: 'coeur', weight: 13 },
  { item: 'drapeau', weight: 13 },
];

const EFFECT_WEIGHTS: readonly WeightedItem<EffectId>[] = [
  { item: 'auto', weight: 70 },
  { item: 'aucun', weight: 10 },
  { item: 'etincelles', weight: 8 },
  { item: 'vapeur', weight: 4 },
  { item: 'joie', weight: 8 },
];

const BG_KIND_WEIGHTS: readonly WeightedItem<BgKind>[] = [
  { item: 'solid', weight: 40 },
  { item: 'gradient', weight: 30 },
  { item: 'rays', weight: 15 },
  { item: 'dots', weight: 15 },
];

/**
 * Applique les règles de cohérence déterministes sur une configuration.
 * Exemple : l'expression « fache » est incompatible avec le monocle.
 * @param config Configuration brute à normaliser.
 * @returns Configuration cohérente.
 */
export function applyCoherenceRules(config: AvatarConfig): AvatarConfig {
  if (config.expression === 'fache' && config.eyewear === 'monocle') {
    return { ...config, eyewear: 'aucun' };
  }
  return config;
}

/**
 * Transforme une chaîne `seed` en configuration complète et déterministe.
 *
 * Ordre fixe du flux PRNG (ne jamais modifier pour préserver les avatars existants) :
 * 1. skin
 * 2. expression
 * 3. pose
 * 4. tilt
 * 5. neckwear
 * 6. neckColor
 * 7. headwear
 * 8. eyewear
 * 9. prop
 * 10. effects
 * 11. bg.kind
 * 12. bg.color (excluant neckColor)
 * 13. bg.color2 (excluant bg.color)
 *
 * @param seed Identifiant stable (pseudo, userId, hash).
 * @returns Configuration d'avatar prête pour le rendu.
 */
export function seedToConfig(seed: string): AvatarConfig {
  const normalizedSeed = seed.trim() || 'default';
  const rng = createPrng(normalizedSeed);

  const skin = pickWeighted(SKIN_WEIGHTS, rng);
  const expression = pickWeighted(EXPRESSION_WEIGHTS, rng);
  const pose = pickUniform(POSE_IDS, rng);
  const tilt = pickWeighted(TILT_WEIGHTS, rng);
  const neckwear = pickWeighted(NECKWEAR_WEIGHTS, rng);
  const neckColor = pickUniform(COLOR_IDS, rng);
  const headwear = pickWeighted(HEADWEAR_WEIGHTS, rng);
  const eyewear = pickWeighted(EYEWEAR_WEIGHTS, rng);
  const prop = pickWeighted(PROP_WEIGHTS, rng);
  const effects = pickWeighted(EFFECT_WEIGHTS, rng);
  const bgKind = pickWeighted(BG_KIND_WEIGHTS, rng);

  const bgCandidates: readonly ColorId[] = COLOR_IDS.filter((c) => c !== neckColor);
  const bgColor = pickUniform(bgCandidates, rng);
  const bg2Candidates: readonly ColorId[] = COLOR_IDS.filter((c) => c !== bgColor);
  const bgColor2 = pickUniform(bg2Candidates, rng);

  return applyCoherenceRules({
    v: ENGINE_VERSION,
    skin,
    expression,
    pose,
    tilt,
    neckwear,
    neckColor,
    headwear,
    eyewear,
    prop,
    effects,
    bg: {
      kind: bgKind,
      color: bgColor,
      color2: bgColor2,
    },
  });
}
