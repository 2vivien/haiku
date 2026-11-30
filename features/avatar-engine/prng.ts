/** Générateur de nombres pseudo-aléatoires déterministe (xmur3 + mulberry32). */
export type Prng = () => number;

/**
 * Hache une chaîne en graine 32 bits via l'algorithme xmur3.
 * @param str Chaîne source (seed).
 * @returns Fonction produisant des entiers 32 bits non signés.
 */
export function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  };
}

/**
 * Crée un générateur Mulberry32 produisant des flottants dans [0, 1[.
 * @param seed Graine entière 32 bits.
 * @returns Fonction PRNG pure à état local encapsulé.
 */
export function mulberry32(seed: number): Prng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Initialise un flux PRNG déterministe à partir d'une chaîne seed.
 * @param seed Chaîne d'entrée.
 * @returns Flux PRNG déterministe.
 */
export function createPrng(seed: string): Prng {
  const hash = xmur3(seed);
  return mulberry32(hash());
}

/**
 * Choisit un élément uniformément dans un tableau non vide.
 * @param items Liste candidate.
 * @param rng Flux PRNG.
 * @returns Élément sélectionné.
 */
export function pickUniform<T>(items: readonly T[], rng: Prng): T {
  const first = items[0];
  if (first === undefined) {
    throw new Error('pickUniform requiert un tableau non vide.');
  }
  const idx = Math.floor(rng() * items.length);
  return items[idx] ?? first;
}

/** Entrée pondérée pour le tirage déterministe. */
export interface WeightedItem<T> {
  readonly item: T;
  readonly weight: number;
}

/**
 * Choisit un élément selon des poids positifs.
 * @param entries Liste d'éléments pondérés.
 * @param rng Flux PRNG.
 * @returns Élément sélectionné.
 */
export function pickWeighted<T>(entries: readonly WeightedItem<T>[], rng: Prng): T {
  const first = entries[0];
  if (first === undefined) {
    throw new Error('pickWeighted requiert au moins une entrée.');
  }
  let total = 0;
  for (const entry of entries) {
    total += entry.weight;
  }
  let target = rng() * total;
  for (const entry of entries) {
    target -= entry.weight;
    if (target <= 0) {
      return entry.item;
    }
  }
  return first.item;
}

/**
 * Tire un booléen avec une probabilité donnée dans [0, 1].
 * @param probability Probabilité de retourner true.
 * @param rng Flux PRNG.
 * @returns Booléen tiré.
 */
export function chance(probability: number, rng: Prng): boolean {
  return rng() < probability;
}
