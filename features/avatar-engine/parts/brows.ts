import { ANCHORS } from '../anchors';
import { SKIN_PALETTES } from '../catalog';
import { attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Expression non gérée : ${String(val)}`);
}

/**
 * Génère les sourcils arrondis adaptés à chacune des 6 expressions.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG des sourcils.
 */
export function renderBrows(ctx: PartContext): string {
  const { expression, skin } = ctx.config;
  const color = SKIN_PALETTES[skin].brows;
  const { browLeft, browRight } = ANCHORS;

  const dash = (x1: number, y1: number, qx: number, qy: number, x2: number, y2: number, w = 7) =>
    `<path ${attr({
      d: `M ${x1} ${y1} Q ${qx} ${qy} ${x2} ${y2}`,
      stroke: color,
      'stroke-width': w,
      'stroke-linecap': 'round',
      fill: 'none',
    })} />`;

  switch (expression) {
    case 'joyeux':
    case 'wow':
      return (
        dash(browLeft.cx - 10, browLeft.cy - 6, browLeft.cx, browLeft.cy - 11, browLeft.cx + 10, browLeft.cy - 7) +
        dash(browRight.cx - 10, browRight.cy - 7, browRight.cx, browRight.cy - 11, browRight.cx + 10, browRight.cy - 6)
      );
    case 'content':
      return (
        dash(browLeft.cx - 10, browLeft.cy - 3, browLeft.cx, browLeft.cy - 8, browLeft.cx + 10, browLeft.cy - 4) +
        dash(browRight.cx - 10, browRight.cy - 4, browRight.cx, browRight.cy - 8, browRight.cx + 10, browRight.cy - 3)
      );
    case 'cool':
    case 'confiant':
      return (
        dash(browLeft.cx - 10, browLeft.cy, browLeft.cx, browLeft.cy - 3, browLeft.cx + 10, browLeft.cy - 1) +
        dash(browRight.cx - 10, browRight.cy - 1, browRight.cx, browRight.cy - 3, browRight.cx + 10, browRight.cy)
      );
    case 'fache':
      return (
        dash(browLeft.cx - 10, browLeft.cy + 2, browLeft.cx + 2, browLeft.cy + 8, browLeft.cx + 14, browLeft.cy + 14, 8) +
        dash(browRight.cx + 10, browRight.cy + 2, browRight.cx - 2, browRight.cy + 8, browRight.cx - 14, browRight.cy + 14, 8)
      );
    default:
      return assertNever(expression);
  }
}
