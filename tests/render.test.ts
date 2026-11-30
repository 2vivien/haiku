import { describe, expect, it } from 'vitest';
import {
  EXPRESSION_IDS,
  NECKWEAR_IDS,
  POSE_IDS,
} from '@/features/avatar-engine/catalog';
import { renderAvatarSvg } from '@/features/avatar-engine/render';
import { seedToConfig } from '@/features/avatar-engine/seed-to-config';

const DEFAULT_OPTS = {
  size: 256,
  framing: 'full' as const,
  shape: 'circle' as const,
  transparent: false,
};

function extractIds(svg: string): string[] {
  return [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1] ?? '');
}

describe('avatar-engine : rendu SVG et sécurité', () => {
  it('produit un SVG unique, sans collisions d id entre deux configs', () => {
    const svgA = renderAvatarSvg(seedToConfig('alice'), DEFAULT_OPTS);
    const svgB = renderAvatarSvg(seedToConfig('bob'), DEFAULT_OPTS);

    expect(svgA.startsWith('<svg ')).toBe(true);
    expect(svgA.endsWith('</svg>')).toBe(true);
    expect(svgA.match(/<svg\b/g)?.length).toBe(1);

    const idsA = extractIds(svgA);
    const idsB = extractIds(svgB);
    expect(idsA.length).toBeGreaterThan(0);
    expect(new Set(idsA).size).toBe(idsA.length);
    for (const id of idsA) {
      expect(idsB).not.toContain(id);
    }
  });

  it('vérifie les éléments attendus pour chaque expression et combinaison pose × neckwear', () => {
    const base = seedToConfig('alice');
    for (const expression of EXPRESSION_IDS) {
      const svg = renderAvatarSvg({ ...base, expression, effects: 'auto' }, DEFAULT_OPTS);
      expect(svg).toContain(`expression ${expression}`);
      if (expression === 'fache') {
        expect(svg).toContain('#FF8A3D');
      }
    }

    for (const pose of POSE_IDS) {
      for (const neckwear of NECKWEAR_IDS) {
        const svg = renderAvatarSvg({ ...base, pose, neckwear }, DEFAULT_OPTS);
        expect(Buffer.byteLength(svg, 'utf-8')).toBeLessThan(9 * 1024);
      }
    }
  });

  it('génère 1000 seeds valides < 12 Ko sans NaN, undefined ni balises dangereuses', () => {
    for (let i = 0; i < 1000; i++) {
      const cfg = seedToConfig(`stress-seed-${i}`);
      const svg = renderAvatarSvg(cfg, DEFAULT_OPTS);
      const bytes = Buffer.byteLength(svg, 'utf-8');

      expect(bytes).toBeLessThan(12 * 1024);
      expect(svg).not.toMatch(/NaN|undefined/);
      expect(svg).not.toMatch(/<script|<foreignObject|<image|\son\w+=/i);
      expect(svg).not.toMatch(/href\s*=\s*["']https?:/i);
    }
  });
});
