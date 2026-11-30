import { z } from 'zod';
import {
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

function enumWithMsg<T extends readonly [string, ...string[]]>(
  name: string,
  values: T,
) {
  return z.enum(values, {
    message: `${name} invalide. Valeurs autorisées : ${values.join(', ')}`,
  });
}

const TiltSchema = z
  .union([z.number(), z.string()])
  .transform((val, ctx) => {
    const num = typeof val === 'number' ? val : Number(val);
    if (!Number.isInteger(num) || !(TILT_VALUES as readonly number[]).includes(num)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `tilt invalide. Valeurs autorisées : ${TILT_VALUES.join(', ')}`,
      });
      return z.NEVER;
    }
    return num as (typeof TILT_VALUES)[number];
  });

/** Schéma Zod strict pour la configuration complète d'un avatar. */
export const AvatarConfigSchema = z
  .object({
    v: z.literal(ENGINE_VERSION),
    skin: enumWithMsg('skin', SKIN_IDS),
    expression: enumWithMsg('expression', EXPRESSION_IDS),
    pose: enumWithMsg('pose', POSE_IDS),
    tilt: TiltSchema,
    neckwear: enumWithMsg('neckwear', NECKWEAR_IDS),
    neckColor: enumWithMsg('neckColor', COLOR_IDS),
    headwear: enumWithMsg('headwear', HEADWEAR_IDS),
    eyewear: enumWithMsg('eyewear', EYEWEAR_IDS),
    prop: enumWithMsg('prop', PROP_IDS),
    effects: enumWithMsg('effects', EFFECT_IDS),
    bg: z
      .object({
        kind: enumWithMsg('bg.kind', BG_KINDS),
        color: enumWithMsg('bg.color', COLOR_IDS),
        color2: enumWithMsg('bg.color2', COLOR_IDS).optional(),
      })
      .strict(),
  })
  .strict();

/** Valeurs par défaut des paramètres de requête HTTP. */
export const DEFAULT_QUERY_PARAMS = {
  seed: 'default',
  format: 'svg',
  size: 256,
  framing: 'bust',
  shape: 'circle',
  transparent: '0',
} as const;

const SeedSchema = z
  .string()
  .min(1, 'seed doit contenir entre 1 et 64 caractères.')
  .max(64, 'seed doit contenir entre 1 et 64 caractères.')
  .regex(/^[\w\-.@+ ]+$/, 'seed contient des caractères non autorisés.');

const CodeSchema = z
  .string()
  .min(4, 'code invalide.')
  .max(200, 'code dépasse 200 caractères.')
  .regex(/^v1\.[A-Za-z0-9_-]+$/, 'Format de code invalide (attendu v1.<base64url>).');

const SizeSchema = z.coerce
  .number({ message: 'size doit être un entier entre 32 et 1024.' })
  .int('size doit être un entier entre 32 et 1024.')
  .min(32, 'size doit être compris entre 32 et 1024.')
  .max(1024, 'size doit être compris entre 32 et 1024.');

/** Schéma Zod en liste blanche pour les query params de GET /api/avatar. */
export const RequestParamsSchema = z
  .object({
    seed: SeedSchema.optional(),
    code: CodeSchema.optional(),
    format: enumWithMsg('format', FORMAT_IDS).default(DEFAULT_QUERY_PARAMS.format),
    size: SizeSchema.default(DEFAULT_QUERY_PARAMS.size),
    framing: enumWithMsg('framing', FRAMING_IDS).default(DEFAULT_QUERY_PARAMS.framing),
    shape: enumWithMsg('shape', SHAPE_IDS).default(DEFAULT_QUERY_PARAMS.shape),
    transparent: z
      .enum(['0', '1'], { message: 'transparent invalide. Valeurs autorisées : 0, 1' })
      .default(DEFAULT_QUERY_PARAMS.transparent),
    skin: enumWithMsg('skin', SKIN_IDS).optional(),
    expression: enumWithMsg('expression', EXPRESSION_IDS).optional(),
    pose: enumWithMsg('pose', POSE_IDS).optional(),
    tilt: TiltSchema.optional(),
    neckwear: enumWithMsg('neckwear', NECKWEAR_IDS).optional(),
    neckColor: enumWithMsg('neckColor', COLOR_IDS).optional(),
    headwear: enumWithMsg('headwear', HEADWEAR_IDS).optional(),
    eyewear: enumWithMsg('eyewear', EYEWEAR_IDS).optional(),
    prop: enumWithMsg('prop', PROP_IDS).optional(),
    effects: enumWithMsg('effects', EFFECT_IDS).optional(),
    bg: enumWithMsg('bg', BG_KINDS).optional(),
    bgColor: enumWithMsg('bgColor', COLOR_IDS).optional(),
    bgColor2: enumWithMsg('bgColor2', COLOR_IDS).optional(),
  })
  .strict();

/** Type inféré des paramètres validés de requête API. */
export type ValidatedRequestParams = z.infer<typeof RequestParamsSchema>;

/**
 * Normalise une liste de paires clé/valeur de requête pour maximiser les hits CDN :
 * retire les paramètres égaux aux valeurs par défaut et trie les clés par ordre alphabétique.
 * @param entries Paires clé/valeur validées.
 * @returns Chaîne de requête triée sans préfixe `?`.
 */
export function normalizeQueryEntries(entries: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  const keys = Object.keys(entries).sort();
  for (const key of keys) {
    const val = entries[key];
    if (val === undefined) continue;
    const str = String(val);
    if (key === 'format' && str === DEFAULT_QUERY_PARAMS.format) continue;
    if (key === 'size' && str === String(DEFAULT_QUERY_PARAMS.size)) continue;
    if (key === 'framing' && str === DEFAULT_QUERY_PARAMS.framing) continue;
    if (key === 'shape' && str === DEFAULT_QUERY_PARAMS.shape) continue;
    if (key === 'transparent' && str === DEFAULT_QUERY_PARAMS.transparent) continue;
    if (key === 'seed' && str === DEFAULT_QUERY_PARAMS.seed && !entries.code) continue;
    search.set(key, str);
  }
  return search.toString();
}
