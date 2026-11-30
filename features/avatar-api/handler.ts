import { createHash } from 'node:crypto';
import { ENGINE_VERSION } from '@/features/avatar-engine/catalog';
import { decodeConfig } from '@/features/avatar-engine/config-code';
import { renderAvatarSvg } from '@/features/avatar-engine/render';
import {
  DEFAULT_QUERY_PARAMS,
  normalizeQueryEntries,
  RequestParamsSchema,
  type ValidatedRequestParams,
} from '@/features/avatar-engine/schema';
import { applyCoherenceRules, seedToConfig } from '@/features/avatar-engine/seed-to-config';
import type { AvatarConfig, RenderOptions } from '@/features/avatar-engine/types';
import { buildBadRequestHeaders, buildImageHeaders } from './headers';
import { svgToPng } from './png';
import { checkPngRateLimit } from './rate-limit';

function computeEtag(normalizedQuery: string, format: string): string {
  const hash = createHash('sha256')
    .update(`v${ENGINE_VERSION}:${format}:${normalizedQuery}`)
    .digest('hex')
    .slice(0, 16);
  return `"${hash}"`;
}

function matchesIfNoneMatch(headerVal: string | null, etag: string): boolean {
  if (!headerVal) return false;
  return headerVal
    .split(',')
    .map((part) => part.trim().replace(/^W\//, ''))
    .includes(etag);
}

function resolveAvatarConfig(params: ValidatedRequestParams): AvatarConfig | null {
  let base: AvatarConfig;
  if (params.code !== undefined) {
    const decoded = decodeConfig(params.code);
    if (!decoded) return null;
    base = decoded;
  } else {
    base = seedToConfig(params.seed ?? DEFAULT_QUERY_PARAMS.seed);
  }

  return applyCoherenceRules({
    ...base,
    skin: params.skin ?? base.skin,
    expression: params.expression ?? base.expression,
    pose: params.pose ?? base.pose,
    tilt: params.tilt ?? base.tilt,
    neckwear: params.neckwear ?? base.neckwear,
    neckColor: params.neckColor ?? base.neckColor,
    headwear: params.headwear ?? base.headwear,
    eyewear: params.eyewear ?? base.eyewear,
    prop: params.prop ?? base.prop,
    effects: params.effects ?? base.effects,
    bg: {
      kind: params.bg ?? base.bg.kind,
      color: params.bgColor ?? base.bg.color,
      color2: params.bgColor2 ?? base.bg.color2,
    },
  });
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return 'local-client';
}

/**
 * Traite une requête HTTP `GET /api/avatar` de bout en bout.
 * @param request Requête HTTP entrante.
 * @returns Réponse SVG, PNG, 304, 400 ou 500 sécurisée.
 */
export async function handleAvatarRequest(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const rawParams = Object.fromEntries(url.searchParams.entries());
    const parsed = RequestParamsSchema.safeParse(rawParams);

    if (!parsed.success) {
      const details = parsed.error.issues.map((issue) => ({
        field: issue.path[0] ? String(issue.path[0]) : 'query',
        message:
          issue.code === 'unrecognized_keys'
            ? 'Paramètre de requête non reconnu.'
            : issue.message,
      }));
      return new Response(JSON.stringify({ error: 'Paramètres invalides.', details }), {
        status: 400,
        headers: buildBadRequestHeaders(),
      });
    }

    const params = parsed.data;
    const config = resolveAvatarConfig(params);
    if (!config) {
      return new Response(
        JSON.stringify({
          error: 'Code avatar invalide.',
          details: [{ field: 'code', message: 'Le code fourni est invalide ou corrompu.' }],
        }),
        { status: 400, headers: buildBadRequestHeaders() },
      );
    }

    const normalizedQuery = normalizeQueryEntries(rawParams);
    const etag = computeEtag(normalizedQuery, params.format);
    const headers = buildImageHeaders(params.format, etag);

    if (matchesIfNoneMatch(request.headers.get('if-none-match'), etag)) {
      return new Response(null, { status: 304, headers });
    }

    const renderOptions: RenderOptions = {
      size: params.size,
      framing: params.framing,
      shape: params.shape,
      transparent: params.transparent === '1',
    };
    const svg = renderAvatarSvg(config, renderOptions);

    if (params.format === 'png') {
      const rate = checkPngRateLimit(getClientKey(request));
      if (!rate.allowed) {
        return new Response(
          JSON.stringify({ error: 'Trop de requêtes PNG. Réessayez dans un instant.' }),
          {
            status: 429,
            headers: {
              'Content-Type': 'application/json; charset=utf-8',
              'Retry-After': String(rate.retryAfterSec),
            },
          },
        );
      }
      const pngBuffer = await svgToPng(svg, params.size);
      return new Response(new Uint8Array(pngBuffer), { status: 200, headers });
    }

    return new Response(svg, { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ error: 'Erreur interne du serveur.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}
