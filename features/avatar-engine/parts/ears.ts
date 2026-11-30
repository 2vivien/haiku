import { ANCHORS } from '../anchors';
import { SKIN_PALETTES } from '../catalog';
import { attr } from '../svg-utils';
import type { PartContext } from '../types';

/**
 * Génère les deux oreilles arrondies en bosses au sommet du crâne.
 * Partage le dégradé `head_grad` pour un raccord lisse avec la tête.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG des oreilles.
 */
export function renderEars(ctx: PartContext): string {
  const gradRef = `url(#${ctx.prefix}_head_grad)`;
  const palette = SKIN_PALETTES[ctx.config.skin];
  const { earLeft, earRight } = ANCHORS;

  const left = `<ellipse ${attr({
    cx: earLeft.cx,
    cy: earLeft.cy + 4,
    rx: earLeft.rx,
    ry: earLeft.ry,
    fill: gradRef,
    transform: `rotate(-20 ${earLeft.cx} ${earLeft.cy + 4})`,
  })} />`;

  const right = `<ellipse ${attr({
    cx: earRight.cx,
    cy: earRight.cy + 4,
    rx: earRight.rx,
    ry: earRight.ry,
    fill: gradRef,
    transform: `rotate(20 ${earRight.cx} ${earRight.cy + 4})`,
  })} />`;

  const innerShade =
    `<ellipse ${attr({
      cx: earLeft.cx + 1,
      cy: earLeft.cy + 7,
      rx: 12,
      ry: 10,
      fill: palette.base,
      opacity: '0.45',
      transform: `rotate(-20 ${earLeft.cx + 1} ${earLeft.cy + 7})`,
    })} />` +
    `<ellipse ${attr({
      cx: earRight.cx - 1,
      cy: earRight.cy + 7,
      rx: 12,
      ry: 10,
      fill: palette.base,
      opacity: '0.45',
      transform: `rotate(20 ${earRight.cx - 1} ${earRight.cy + 7})`,
    })} />`;

  return `${left}${right}${innerShade}`;
}
