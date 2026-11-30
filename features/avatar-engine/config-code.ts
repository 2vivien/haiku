import {
  BG_KINDS,
  COLOR_IDS,
  EFFECT_IDS,
  ENGINE_VERSION,
  EYEWEAR_IDS,
  EXPRESSION_IDS,
  HEADWEAR_IDS,
  NECKWEAR_IDS,
  POSE_IDS,
  PROP_IDS,
  SKIN_IDS,
  TILT_VALUES,
} from './catalog';
import { AvatarConfigSchema } from './schema';
import type { AvatarConfig } from './types';

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string | null {
  try {
    const padded =
      encoded.replace(/-/g, '+').replace(/_/g, '/') +
      '==='.slice((encoded.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

function at<T>(arr: readonly T[], idx: unknown): T | undefined {
  if (typeof idx !== 'number' || !Number.isInteger(idx) || idx < 0 || idx >= arr.length) {
    return undefined;
  }
  return arr[idx];
}

/**
 * Encode une configuration d'avatar en chaîne compacte `v1.<base64url>` (~45–55 caractères)
 * basée sur les index append-only de `catalog.ts`.
 * @param config Configuration valide d'avatar.
 * @returns Code portable stockable en base de données.
 */
export function encodeConfig(config: AvatarConfig): string {
  const tuple: number[] = [
    ENGINE_VERSION,
    SKIN_IDS.indexOf(config.skin),
    EXPRESSION_IDS.indexOf(config.expression),
    POSE_IDS.indexOf(config.pose),
    TILT_VALUES.indexOf(config.tilt),
    NECKWEAR_IDS.indexOf(config.neckwear),
    COLOR_IDS.indexOf(config.neckColor),
    HEADWEAR_IDS.indexOf(config.headwear),
    EYEWEAR_IDS.indexOf(config.eyewear),
    PROP_IDS.indexOf(config.prop),
    EFFECT_IDS.indexOf(config.effects),
    BG_KINDS.indexOf(config.bg.kind),
    COLOR_IDS.indexOf(config.bg.color),
  ];
  if (config.bg.color2) {
    tuple.push(COLOR_IDS.indexOf(config.bg.color2));
  }
  return `v1.${toBase64Url(JSON.stringify(tuple))}`;
}

/**
 * Décode et valide strictement un code d'avatar (`v1.<base64url>`).
 * Ne lève jamais d'exception : retourne `null` si le format ou les valeurs sont invalides.
 * @param code Chaîne encodée à décoder.
 * @returns Configuration validée ou `null`.
 */
export function decodeConfig(code: string): AvatarConfig | null {
  if (typeof code !== 'string' || code.length < 4 || code.length > 200) {
    return null;
  }
  if (!code.startsWith('v1.')) {
    return null;
  }
  const payload = code.slice(3);
  if (!/^[A-Za-z0-9_-]+$/.test(payload)) {
    return null;
  }
  const jsonStr = fromBase64Url(payload);
  if (!jsonStr) {
    return null;
  }
  try {
    const raw: unknown = JSON.parse(jsonStr);
    if (!Array.isArray(raw) || raw.length < 13 || raw.length > 14) {
      return null;
    }
    const candidate = {
      v: raw[0],
      skin: at(SKIN_IDS, raw[1]),
      expression: at(EXPRESSION_IDS, raw[2]),
      pose: at(POSE_IDS, raw[3]),
      tilt: at(TILT_VALUES, raw[4]),
      neckwear: at(NECKWEAR_IDS, raw[5]),
      neckColor: at(COLOR_IDS, raw[6]),
      headwear: at(HEADWEAR_IDS, raw[7]),
      eyewear: at(EYEWEAR_IDS, raw[8]),
      prop: at(PROP_IDS, raw[9]),
      effects: at(EFFECT_IDS, raw[10]),
      bg: {
        kind: at(BG_KINDS, raw[11]),
        color: at(COLOR_IDS, raw[12]),
        ...(raw[13] !== undefined ? { color2: at(COLOR_IDS, raw[13]) } : {}),
      },
    };
    const parsed = AvatarConfigSchema.safeParse(candidate);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
