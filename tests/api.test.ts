import { describe, expect, it } from 'vitest';
import { handleAvatarRequest } from '@/features/avatar-api/handler';
import { encodeConfig } from '@/features/avatar-engine/config-code';
import { renderAvatarSvg } from '@/features/avatar-engine/render';
import { seedToConfig } from '@/features/avatar-engine/seed-to-config';

describe('avatar-api : GET /api/avatar', () => {
  it('renvoie un SVG déterministe avec tous les en-têtes cache et sécurité', async () => {
    const req1 = new Request('http://localhost:3000/api/avatar?seed=alice');
    const req2 = new Request('http://localhost:3000/api/avatar?seed=alice');
    const res1 = await handleAvatarRequest(req1);
    const res2 = await handleAvatarRequest(req2);

    expect(res1.status).toBe(200);
    expect(res1.headers.get('content-type')).toBe('image/svg+xml; charset=utf-8');
    expect(res1.headers.get('cache-control')).toContain('immutable');
    expect(res1.headers.get('x-content-type-options')).toBe('nosniff');
    expect(res1.headers.get('content-security-policy')).toContain("default-src 'none'");
    expect(res1.headers.get('cross-origin-resource-policy')).toBe('cross-origin');
    expect(res1.headers.get('access-control-allow-origin')).toBe('*');

    const body1 = await res1.text();
    const body2 = await res2.text();
    expect(body1).toBe(body2);
    expect(body1).toBe(
      renderAvatarSvg(seedToConfig('alice'), {
        size: 256,
        framing: 'bust',
        shape: 'circle',
        transparent: false,
      }),
    );

    const etag = res1.headers.get('etag');
    expect(etag).toBeTruthy();
    const res304 = await handleAvatarRequest(
      new Request('http://localhost:3000/api/avatar?seed=alice', {
        headers: { 'if-none-match': etag ?? '' },
      }),
    );
    expect(res304.status).toBe(304);
  });

  it('renvoie un PNG valide (signature 89 50 4E 47) avec sharp', async () => {
    const res = await handleAvatarRequest(
      new Request('http://localhost:3000/api/avatar?seed=bob&format=png&size=128'),
    );
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe('image/png');
    const buf = Buffer.from(await res.arrayBuffer());
    expect(buf[0]).toBe(0x89);
    expect(buf[1]).toBe(0x50);
    expect(buf[2]).toBe(0x4e);
    expect(buf[3]).toBe(0x47);
  });

  it('accepte un code valide et rend le même SVG que le moteur client', async () => {
    const cfg = seedToConfig('custom-check');
    const code = encodeConfig({ ...cfg, headwear: 'couronne' });
    const res = await handleAvatarRequest(
      new Request(`http://localhost:3000/api/avatar?code=${encodeURIComponent(code)}`),
    );
    expect(res.status).toBe(200);
    const body = await res.text();
    expect(body).toBe(
      renderAvatarSvg(
        { ...cfg, headwear: 'couronne' },
        { size: 256, framing: 'bust', shape: 'circle', transparent: false },
      ),
    );
  });

  it('rejette en 400 les entrées invalides ou tentatives d injection sans les refléter', async () => {
    const badUrls = [
      'http://localhost:3000/api/avatar?seed=<script>alert(1)</script>',
      `http://localhost:3000/api/avatar?seed=${'a'.repeat(70)}`,
      'http://localhost:3000/api/avatar?size=4096',
      'http://localhost:3000/api/avatar?expression=x%22%20onload%3D%22alert(1)',
      'http://localhost:3000/api/avatar?code=v1.corrupted_payload',
      'http://localhost:3000/api/avatar?injectedParam=evil',
    ];
    for (const url of badUrls) {
      const res = await handleAvatarRequest(new Request(url));
      expect(res.status).toBe(400);
      const text = await res.text();
      expect(text).not.toContain('<script>');
      expect(text).not.toContain('onload');
      expect(text).not.toContain('injectedParam');
    }
  });
});
