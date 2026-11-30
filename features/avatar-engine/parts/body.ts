import { ANCHORS } from '../anchors';
import { SKIN_PALETTES } from '../catalog';
import { attr, linearGradient } from '../svg-utils';
import type { PartContext } from '../types';

/**
 * Génère le torse arrondi de la mascotte avec son dégradé et l'ombre douce sous le menton.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG du torse.
 */
export function renderBody(ctx: PartContext): string {
  const palette = SKIN_PALETTES[ctx.config.skin];
  const gradId = `${ctx.prefix}_body_grad`;
  const { cx, cy, width, height, rx } = ANCHORS.torso;
  const x = cx - width / 2;
  const y = cy - height / 2;

  const defs = `<defs>${linearGradient(gradId, [
    { offset: '0%', color: palette.base },
    { offset: '65%', color: palette.base },
    { offset: '100%', color: palette.shade },
  ])}</defs>`;

  const torsoRect = `<rect ${attr({
    x,
    y,
    width,
    height,
    rx,
    fill: `url(#${gradId})`,
  })} />`;

  const chinShadow = `<ellipse ${attr({
    cx,
    cy: y + 12,
    rx: 38,
    ry: 13,
    fill: palette.shade,
    opacity: '0.55',
  })} />`;

  return `${defs}${torsoRect}${chinShadow}`;
}
