import type { AvatarConfig, RenderOptions } from './types';

const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;

/**
 * Vérifie qu'une chaîne correspond strictement à une couleur hexadécimale `#RRGGBB`.
 * @param color Chaîne à tester.
 * @returns `true` si la couleur est sûre et valide.
 */
export function isHexColor(color: string): boolean {
  return HEX_COLOR_RE.test(color);
}

/**
 * Échappe les caractères spéciaux XML pour prévenir toute injection dans les attributs ou nœuds texte.
 * @param value Valeur brute à sécuriser.
 * @returns Chaîne échappée compatible XML/SVG.
 */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Formate une liste d'attributs SVG en échappant chaque valeur.
 * @param attrs Dictionnaire clé/valeur d'attributs.
 * @returns Chaîne d'attributs prête pour une balise SVG.
 */
export function attr(attrs: Record<string, string | number | undefined>): string {
  const parts: string[] = [];
  for (const [key, val] of Object.entries(attrs)) {
    if (val === undefined) continue;
    parts.push(`${key}="${escapeXml(String(val))}"`);
  }
  return parts.join(' ');
}

/**
 * Enveloppe du contenu SVG dans un élément `<g>` si le contenu n'est pas vide.
 * @param content Contenu interne SVG.
 * @param attrs Attributs optionnels du groupe.
 * @returns Élément `<g>...</g>` ou chaîne vide.
 */
export function g(
  content: string,
  attrs: Record<string, string | number | undefined> = {},
): string {
  if (!content.trim()) return '';
  const serialized = attr(attrs);
  return serialized ? `<g ${serialized}>${content}</g>` : `<g>${content}</g>`;
}

/**
 * Génère un préfixe court FNV-1a unique par configuration et options de rendu
 * afin d'isoler tous les `id` SVG (`<defs>`, dégradés, clipPath).
 * @param config Configuration de l'avatar.
 * @param options Options de rendu.
 * @returns Préfixe alphanumérique court (ex. `av_3f9a1b`).
 */
export function hashConfigShort(config: AvatarConfig, options: RenderOptions): string {
  const key = JSON.stringify([config, options.framing, options.shape, options.transparent]);
  let hash = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return `av_${(hash >>> 0).toString(36)}`;
}

/**
 * Éclaircit ou assombrit une couleur `#RRGGBB` de manière déterministe.
 * @param hex Couleur `#RRGGBB` validée.
 * @param factor Facteur dans [-1, 1] (>0 éclaircit, <0 assombrit).
 * @returns Couleur `#RRGGBB` résultante.
 */
export function adjustHex(hex: string, factor: number): string {
  if (!isHexColor(hex)) return '#000000';
  const r = parseInt(hex.slice(1, 3), 16);
  const gVal = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  const mix = (c: number) => {
    const target = factor >= 0 ? 255 : 0;
    const clamped = Math.min(1, Math.max(0, Math.abs(factor)));
    return Math.round(c + (target - c) * clamped)
      .toString(16)
      .padStart(2, '0');
  };

  return `#${mix(r)}${mix(gVal)}${mix(b)}`.toUpperCase();
}

/**
 * Construit un `<linearGradient>` vertical ou incliné avec identifiant préfixé.
 * @param id Identifiant complet préfixé.
 * @param stops Arrêts de couleur.
 * @param coords Coordonnées optionnelles (x1, y1, x2, y2).
 * @returns Balise `<linearGradient>...</linearGradient>`.
 */
export function linearGradient(
  id: string,
  stops: readonly { offset: string; color: string; opacity?: number }[],
  coords: { x1?: string; y1?: string; x2?: string; y2?: string } = {},
): string {
  const stopsXml = stops
    .map((s) => `<stop ${attr({ offset: s.offset, 'stop-color': s.color, 'stop-opacity': s.opacity })} />`)
    .join('');
  return `<linearGradient ${attr({
    id,
    x1: coords.x1 ?? '0%',
    y1: coords.y1 ?? '0%',
    x2: coords.x2 ?? '0%',
    y2: coords.y2 ?? '100%',
  })}>${stopsXml}</linearGradient>`;
}
