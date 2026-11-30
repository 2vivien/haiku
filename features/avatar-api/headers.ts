import type { FormatId } from '@/features/avatar-engine/types';

/** En-têtes de cache immuable d'un an pour les rendus déterministes. */
const IMMUTABLE_CACHE = 'public, max-age=31536000, s-maxage=31536000, immutable';

/**
 * Construit les en-têtes HTTP complets pour une réponse image SVG ou PNG.
 * @param format Format de sortie (`svg` ou `png`).
 * @param etag ETag calculé entre guillemets.
 * @returns Objet `HeadersInit` sécurisé.
 */
export function buildImageHeaders(format: FormatId, etag: string): Record<string, string> {
  const base: Record<string, string> = {
    'Cache-Control': IMMUTABLE_CACHE,
    ETag: etag,
    'Content-Type': format === 'png' ? 'image/png' : 'image/svg+xml; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cross-Origin-Resource-Policy': 'cross-origin',
    'Access-Control-Allow-Origin': '*',
    Vary: 'Accept-Encoding',
  };

  if (format === 'svg') {
    base['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; sandbox";
  }

  return base;
}

/**
 * Construit les en-têtes pour une erreur client 400.
 * @returns En-têtes JSON avec cache court.
 */
export function buildBadRequestHeaders(): Record<string, string> {
  return {
    'Cache-Control': 'public, max-age=60',
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Access-Control-Allow-Origin': '*',
  };
}
