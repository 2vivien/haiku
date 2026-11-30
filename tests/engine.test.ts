import { describe, expect, it } from 'vitest';
import {
  COLOR_PALETTE,
  EXPRESSION_IDS,
  SKIN_PALETTES,
  STATIC_COLORS,
} from '@/features/avatar-engine/catalog';
import { decodeConfig, encodeConfig } from '@/features/avatar-engine/config-code';
import { seedToConfig } from '@/features/avatar-engine/seed-to-config';

describe('avatar-engine : déterminisme, distribution et codes', () => {
  it('produit exactement la même config pour 100 seeds répétés', () => {
    for (let i = 0; i < 100; i++) {
      const seed = `user-determinism-${i}`;
      expect(seedToConfig(seed)).toEqual(seedToConfig(seed));
    }
  });

  it('respecte la distribution pondérée des 6 expressions sur 5000 seeds (±3 pts)', () => {
    const counts: Record<string, number> = Object.fromEntries(
      EXPRESSION_IDS.map((id) => [id, 0]),
    );
    const total = 5000;
    for (let i = 0; i < total; i++) {
      const cfg = seedToConfig(`dist-seed-${i}`);
      counts[cfg.expression] = (counts[cfg.expression] ?? 0) + 1;
    }
    const expectedPct: Record<(typeof EXPRESSION_IDS)[number], number> = {
      joyeux: 22,
      content: 22,
      confiant: 22,
      cool: 14,
      wow: 12,
      fache: 8,
    };
    for (const id of EXPRESSION_IDS) {
      const actualPct = ((counts[id] ?? 0) / total) * 100;
      expect(Math.abs(actualPct - expectedPct[id])).toBeLessThanOrEqual(3);
    }
  });

  it('garantit la stabilité des snapshots de référence (alice, bob, user_1)', () => {
    expect(seedToConfig('alice')).toMatchInlineSnapshot(`
      {
        "bg": {
          "color": "ambre-or",
          "color2": "rose-bonbon",
          "kind": "solid",
        },
        "effects": "vapeur",
        "expression": "wow",
        "eyewear": "monocle",
        "headwear": "aucun",
        "neckColor": "orange-vif",
        "neckwear": "cravate",
        "pose": "pouce",
        "prop": "drapeau",
        "skin": "mangue",
        "tilt": 4,
        "v": 1,
      }
    `);
    expect(seedToConfig('bob')).toMatchInlineSnapshot(`
      {
        "bg": {
          "color": "turquoise",
          "color2": "rose-bonbon",
          "kind": "rays",
        },
        "effects": "auto",
        "expression": "joyeux",
        "eyewear": "aucun",
        "headwear": "paille",
        "neckColor": "rose-bonbon",
        "neckwear": "cravate",
        "pose": "hanches",
        "prop": "aucun",
        "skin": "citron",
        "tilt": 0,
        "v": 1,
      }
    `);
    expect(seedToConfig('user_1')).toMatchInlineSnapshot(`
      {
        "bg": {
          "color": "bleu-pervenche",
          "color2": "orange-vif",
          "kind": "dots",
        },
        "effects": "auto",
        "expression": "fache",
        "eyewear": "aucun",
        "headwear": "aucun",
        "neckColor": "azur",
        "neckwear": "echarpe",
        "pose": "pointer",
        "prop": "aucun",
        "skin": "menthe",
        "tilt": 8,
        "v": 1,
      }
    `);
  });

  it('encode et décode sans perte, et renvoie null sur les entrées malformées', () => {
    for (let i = 0; i < 50; i++) {
      const cfg = seedToConfig(`roundtrip-${i}`);
      const code = encodeConfig(cfg);
      expect(code.startsWith('v1.')).toBe(true);
      expect(code.length).toBeLessThanOrEqual(200);
      expect(decodeConfig(code)).toEqual(cfg);
    }
    const invalidInputs = [
      '',
      'n importe quoi',
      'v2.abc',
      'v1.!!!',
      `v1.${'a'.repeat(210)}`,
      'v1.eyJ2IjoxLCJzIjoiPGltZz4ifQ',
    ];
    for (const bad of invalidInputs) {
      expect(decodeConfig(bad)).toBeNull();
    }
  });

  it('valide que toutes les couleurs du catalogue respectent #RRGGBB', () => {
    const hexRe = /^#[0-9A-F]{6}$/i;
    for (const c of Object.values(COLOR_PALETTE)) {
      expect(c).toMatch(hexRe);
    }
    for (const c of Object.values(STATIC_COLORS)) {
      expect(c).toMatch(hexRe);
    }
    for (const skin of Object.values(SKIN_PALETTES)) {
      expect(skin.light).toMatch(hexRe);
      expect(skin.base).toMatch(hexRe);
      expect(skin.shade).toMatch(hexRe);
      expect(skin.brows).toMatch(hexRe);
    }
  });
});
