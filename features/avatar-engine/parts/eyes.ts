import { ANCHORS } from '../anchors';
import { SKIN_PALETTES, STATIC_COLORS } from '../catalog';
import { attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Expression non gérée : ${String(val)}`);
}

function glossyEye(cx: number, cy: number, doubleHighlight: boolean): string {
  const sclera = `<circle ${attr({ cx, cy, r: 24, fill: STATIC_COLORS.eyeHighlight })} />`;
  const iris = `<circle ${attr({ cx, cy: cy + 1, r: 18, fill: STATIC_COLORS.eyeDark })} />`;
  const shineMain = `<circle ${attr({ cx: cx - 6, cy: cy - 6, r: 6.2, fill: STATIC_COLORS.eyeHighlight })} />`;
  const shineSub = doubleHighlight
    ? `<circle ${attr({ cx: cx + 6, cy: cy + 6, r: 2.6, fill: STATIC_COLORS.eyeHighlight })} />`
    : '';
  return `${sclera}${iris}${shineMain}${shineSub}`;
}

function starIris(cx: number, cy: number, color: string): string {
  const d = [
    `M ${cx} ${cy - 16}`,
    `Q ${cx + 3} ${cy - 3} ${cx + 14} ${cy}`,
    `Q ${cx + 3} ${cy + 3} ${cx} ${cy + 16}`,
    `Q ${cx - 3} ${cy + 3} ${cx - 14} ${cy}`,
    `Q ${cx - 3} ${cy - 3} ${cx} ${cy - 16} Z`,
  ].join(' ');
  return `<ellipse ${attr({ cx, cy, rx: 21, ry: 25, fill: STATIC_COLORS.eyeHighlight })} /><path ${attr({
    d,
    fill: color,
  })} />`;
}

/**
 * Génère les yeux de la mascotte selon les 6 expressions de référence.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG des yeux.
 */
export function renderEyes(ctx: PartContext): string {
  const { expression, skin } = ctx.config;
  const { eyeLeft, eyeRight } = ANCHORS;
  const dark = STATIC_COLORS.eyeDark;

  switch (expression) {
    case 'joyeux':
      return glossyEye(eyeLeft.cx, eyeLeft.cy, true) + glossyEye(eyeRight.cx, eyeRight.cy, true);
    case 'confiant':
      return glossyEye(eyeLeft.cx, eyeLeft.cy, false) + glossyEye(eyeRight.cx, eyeRight.cy, false);
    case 'content':
      return (
        `<path ${attr({
          d: `M ${eyeLeft.cx - 15} ${eyeLeft.cy + 4} Q ${eyeLeft.cx} ${eyeLeft.cy - 14} ${eyeLeft.cx + 15} ${eyeLeft.cy + 4}`,
          stroke: dark,
          'stroke-width': 6.5,
          'stroke-linecap': 'round',
          fill: 'none',
        })} />` +
        `<path ${attr({
          d: `M ${eyeRight.cx - 15} ${eyeRight.cy + 4} Q ${eyeRight.cx} ${eyeRight.cy - 14} ${eyeRight.cx + 15} ${eyeRight.cy + 4}`,
          stroke: dark,
          'stroke-width': 6.5,
          'stroke-linecap': 'round',
          fill: 'none',
        })} />`
      );
    case 'cool':
      return (
        `<path ${attr({
          d: `M ${eyeLeft.cx - 15} ${eyeLeft.cy} Q ${eyeLeft.cx} ${eyeLeft.cy + 3} ${eyeLeft.cx + 15} ${eyeLeft.cy}`,
          stroke: dark,
          'stroke-width': 6.5,
          'stroke-linecap': 'round',
          fill: 'none',
        })} />` +
        `<path ${attr({
          d: `M ${eyeRight.cx - 15} ${eyeRight.cy} Q ${eyeRight.cx} ${eyeRight.cy + 3} ${eyeRight.cx + 15} ${eyeRight.cy}`,
          stroke: dark,
          'stroke-width': 6.5,
          'stroke-linecap': 'round',
          fill: 'none',
        })} />`
      );
    case 'wow': {
      const starColor = SKIN_PALETTES[skin].base;
      return starIris(eyeLeft.cx, eyeLeft.cy, starColor) + starIris(eyeRight.cx, eyeRight.cy, starColor);
    }
    case 'fache':
      return (
        `<path ${attr({
          d: `M ${eyeLeft.cx - 14} ${eyeLeft.cy - 10} L ${eyeLeft.cx + 10} ${eyeLeft.cy + 2} L ${eyeLeft.cx - 14} ${eyeLeft.cy + 12}`,
          stroke: dark,
          'stroke-width': 7,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          fill: 'none',
        })} />` +
        `<path ${attr({
          d: `M ${eyeRight.cx + 14} ${eyeRight.cy - 10} L ${eyeRight.cx - 10} ${eyeRight.cy + 2} L ${eyeRight.cx + 14} ${eyeRight.cy + 12}`,
          stroke: dark,
          'stroke-width': 7,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          fill: 'none',
        })} />`
      );
    default:
      return assertNever(expression);
  }
}
