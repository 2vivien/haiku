import { ANCHORS } from '../anchors';
import { SKIN_PALETTES } from '../catalog';
import { attr, linearGradient } from '../svg-utils';
import type { PartContext } from '../types';

/**
 * Génère les deux petites jambes cylindriques et pieds arrondis.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG des jambes.
 */
export function renderLegs(ctx: PartContext): string {
  const palette = SKIN_PALETTES[ctx.config.skin];
  const gradId = `${ctx.prefix}_leg_grad`;
  const defs = `<defs>${linearGradient(gradId, [
    { offset: '0%', color: palette.shade },
    { offset: '40%', color: palette.base },
    { offset: '100%', color: palette.shade },
  ])}</defs>`;

  const legL = `<rect ${attr({
    x: ANCHORS.footLeft.cx - 14,
    y: 318,
    width: 28,
    height: 44,
    rx: 13,
    fill: `url(#${gradId})`,
  })} />`;

  const legR = `<rect ${attr({
    x: ANCHORS.footRight.cx - 14,
    y: 318,
    width: 28,
    height: 44,
    rx: 13,
    fill: `url(#${gradId})`,
  })} />`;

  return `${defs}${legL}${legR}`;
}
