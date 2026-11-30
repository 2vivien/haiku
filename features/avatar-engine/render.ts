import { ANCHORS } from './anchors';
import {
  renderArms,
  renderBackground,
  renderBody,
  renderBrows,
  renderCheeks,
  renderEars,
  renderEffects,
  renderEyes,
  renderEyewear,
  renderHead,
  renderHeadwear,
  renderLegs,
  renderMouth,
  renderNeckwear,
  renderProps,
  renderShadow,
} from './parts';
import { attr, g, hashConfigShort } from './svg-utils';
import type { AvatarConfig, PartContext, RenderOptions } from './types';

function buildShapeClip(options: RenderOptions, prefix: string): {
  defs: string;
  clipAttr: Record<string, string>;
} {
  if (options.shape === 'square') {
    return { defs: '', clipAttr: {} };
  }
  const bounds = options.framing === 'bust' ? ANCHORS.bustBounds : ANCHORS.fullBounds;
  const clipId = `${prefix}_shape_clip`;

  if (options.shape === 'circle') {
    const r = bounds.width / 2;
    const cx = bounds.x + r;
    const cy = bounds.y + bounds.height / 2;
    return {
      defs: `<defs><clipPath ${attr({ id: clipId })}><circle ${attr({ cx, cy, r })} /></clipPath></defs>`,
      clipAttr: { 'clip-path': `url(#${clipId})` },
    };
  }

  const rx = Math.round(bounds.width * 0.18);
  return {
    defs: `<defs><clipPath ${attr({ id: clipId })}><rect ${attr({
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: bounds.height,
      rx,
    })} /></clipPath></defs>`,
    clipAttr: { 'clip-path': `url(#${clipId})` },
  };
}

/**
 * Génère la chaîne SVG complète d'un avatar de manière pure et synchrone.
 * Respecte l'ordre strict `LAYER_ORDER` et isole chaque identifiant interne par préfixe.
 * @param config Configuration complète de l'avatar.
 * @param options Options de taille, cadrage, forme et transparence.
 * @returns Chaîne SVG valide prête pour `<img>` ou conversion PNG.
 */
export function renderAvatarSvg(config: AvatarConfig, options: RenderOptions): string {
  const prefix = hashConfigShort(config, options);
  const ctx: PartContext = { config, options, prefix };

  const viewBox = options.framing === 'bust' ? ANCHORS.viewBoxBust : ANCHORS.viewBoxFull;
  const arms = renderArms(ctx);

  const headTilt =
    config.tilt !== 0
      ? { transform: `rotate(${config.tilt} ${ANCHORS.head.pivotX} ${ANCHORS.head.pivotY})` }
      : {};

  const headLayers = [
    renderHead(ctx),
    renderEars(ctx),
    renderCheeks(ctx),
    renderBrows(ctx),
    renderEyes(ctx),
    renderMouth(ctx),
    renderEyewear(ctx),
    renderHeadwear(ctx),
  ].join('');

  const allLayers = [
    renderBackground(ctx),
    renderShadow(ctx),
    arms.back,
    renderLegs(ctx),
    renderBody(ctx),
    renderNeckwear(ctx),
    arms.front,
    g(headLayers, headTilt),
    renderProps(ctx),
    renderEffects(ctx),
  ].join('');

  const { defs, clipAttr } = buildShapeClip(options, prefix);
  const body = Object.keys(clipAttr).length > 0 ? g(allLayers, clipAttr) : allLayers;

  return `<svg ${attr({
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox,
    width: options.size,
    height: options.size,
    role: 'img',
    'aria-label': `Avatar mascotte, expression ${config.expression}`,
  })}>${defs}${body}</svg>`;
}
