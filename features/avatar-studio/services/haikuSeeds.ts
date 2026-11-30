const HAIKU_NOUNS = [
  'brise',
  'lune',
  'cerisier',
  'nuage',
  'feuille',
  'onde',
  'pluie',
  'etoile',
  'matin',
  'bambou',
  'riviere',
  'neige',
  'ombre',
  'fleur',
  'vent',
  'source',
  'colline',
  'eclat',
  'aube',
  'mousse',
  'galet',
  'pivoine',
  'lotus',
  'horizon',
] as const;

const HAIKU_EPITHETS = [
  'calme',
  'ambre',
  'clair',
  'leger',
  'serein',
  'dore',
  'vif',
  'pur',
  'frais',
  'tendre',
  'paisible',
  'sage',
  'libre',
  'subtil',
  'radieux',
  'secret',
  'joyeux',
  'doux',
  'lointain',
  'profond',
  'lent',
  'fluide',
  'neuf',
  'tranquille',
] as const;

/**
 * Génère de manière déterministe une liste de 24 noms poétiques de style haïku
 * compatibles avec les règles de validation des seeds (`[a-z-]`).
 * @param batchIndex Numéro du lot de galerie (>= 1).
 * @returns Tableau de 24 seeds haïku uniques.
 */
export function generateHaikuSeeds(batchIndex: number): string[] {
  const count = 24;
  const nLen = HAIKU_NOUNS.length;
  const eLen = HAIKU_EPITHETS.length;
  const used = new Set<string>();
  const seeds: string[] = [];

  for (let i = 0; i < count; i++) {
    const nounIdx = (i + (batchIndex - 1) * 5) % nLen;
    const epitIdx = (i * 7 + (batchIndex - 1) * 11) % eLen;
    const noun = HAIKU_NOUNS[nounIdx] ?? 'brise';
    const epithet = HAIKU_EPITHETS[epitIdx] ?? 'calme';
    let candidate = `${noun}-${epithet}`;
    if (used.has(candidate)) {
      candidate = `${noun}-${epithet}-${batchIndex}`;
    }
    used.add(candidate);
    seeds.push(candidate);
  }

  return seeds;
}
