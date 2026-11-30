interface BucketEntry {
  count: number;
  resetAt: number;
}

const PNG_WINDOW_MS = 60_000;
const PNG_MAX_REQUESTS = 90;
const buckets = new Map<string, BucketEntry>();

/**
 * Vérifie si un client peut encore demander un rendu PNG dans la fenêtre glissante courante.
 * Le format SVG reste illimité car il est léger et mis en cache par le CDN.
 * @param clientKey Identifiant anonymisé de l'appelant (ex. IP issue de x-forwarded-for).
 * @param nowMs Horodatage courant en millisecondes (injectable pour les tests).
 * @returns `{ allowed, retryAfterSec }`.
 */
export function checkPngRateLimit(
  clientKey: string,
  nowMs = Date.now(),
): { allowed: boolean; retryAfterSec: number } {
  if (buckets.size > 5000) {
    for (const [key, entry] of buckets.entries()) {
      if (entry.resetAt <= nowMs) buckets.delete(key);
    }
  }

  const current = buckets.get(clientKey);
  if (!current || current.resetAt <= nowMs) {
    buckets.set(clientKey, { count: 1, resetAt: nowMs + PNG_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= PNG_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - nowMs) / 1000));
    return { allowed: false, retryAfterSec };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}
