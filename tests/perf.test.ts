import { describe, expect, it } from 'vitest';
import { svgToPng } from '@/features/avatar-api/png';
import { renderAvatarSvg } from '@/features/avatar-engine/render';
import { seedToConfig } from '@/features/avatar-engine/seed-to-config';

describe('performance : seuils SVG et PNG', () => {
  it('génère 1000 SVG en moins de 5 ms en moyenne et < 8 Ko en moyenne', () => {
    const opts = { size: 256, framing: 'full' as const, shape: 'circle' as const, transparent: false };
    let totalBytes = 0;
    const start = performance.now();

    for (let i = 0; i < 1000; i++) {
      const svg = renderAvatarSvg(seedToConfig(`perf-${i}`), opts);
      totalBytes += Buffer.byteLength(svg, 'utf-8');
    }

    const elapsedMs = performance.now() - start;
    const avgMs = elapsedMs / 1000;
    const avgKb = totalBytes / 1000 / 1024;

    expect(avgMs).toBeLessThan(5);
    expect(avgKb).toBeLessThan(8);
  });

  it('convertit un SVG 256 px en PNG sous le seuil de non-régression', async () => {
    const svg = renderAvatarSvg(seedToConfig('perf-png'), {
      size: 256,
      framing: 'bust',
      shape: 'circle',
      transparent: false,
    });
    // Chauffe sharp une fois pour mesurer le régime nominal
    await svgToPng(svg, 256);

    const start = performance.now();
    const png = await svgToPng(svg, 256);
    const durationMs = performance.now() - start;

    expect(png.byteLength).toBeGreaterThan(500);
    expect(durationMs).toBeLessThan(150);
  });
});
