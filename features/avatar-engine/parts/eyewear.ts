import { ANCHORS } from '../anchors';
import { STATIC_COLORS } from '../catalog';
import { attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Eyewear non géré : ${String(val)}`);
}

/**
 * Génère les lunettes ou le monocle centrés sur les yeux de la mascotte.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG des lunettes.
 */
export function renderEyewear(ctx: PartContext): string {
  const { eyewear } = ctx.config;
  const { eyeLeft, eyeRight } = ANCHORS;

  switch (eyewear) {
    case 'aucun':
      return '';
    case 'rondes': {
      const frame = '#2D2824';
      const lensL = `<circle ${attr({ cx: eyeLeft.cx, cy: eyeLeft.cy, r: 29, fill: '#FFFFFF', 'fill-opacity': '0.14', stroke: frame, 'stroke-width': 4.5 })} />`;
      const lensR = `<circle ${attr({ cx: eyeRight.cx, cy: eyeRight.cy, r: 29, fill: '#FFFFFF', 'fill-opacity': '0.14', stroke: frame, 'stroke-width': 4.5 })} />`;
      const bridge = `<path ${attr({ d: `M ${eyeLeft.cx + 29} ${eyeLeft.cy} Q 200 ${eyeLeft.cy - 6} ${eyeRight.cx - 29} ${eyeRight.cy}`, stroke: frame, 'stroke-width': 4.5, fill: 'none' })} />`;
      return `${lensL}${lensR}${bridge}`;
    }
    case 'soleil': {
      const frame = STATIC_COLORS.eyeDark;
      const lensL = `<rect ${attr({ x: eyeLeft.cx - 34, y: eyeLeft.cy - 22, width: 66, height: 44, rx: 14, fill: frame })} />`;
      const lensR = `<rect ${attr({ x: eyeRight.cx - 32, y: eyeRight.cy - 22, width: 66, height: 44, rx: 14, fill: frame })} />`;
      const bridge = `<rect ${attr({ x: eyeLeft.cx + 30, y: eyeLeft.cy - 10, width: 20, height: 7, rx: 3, fill: frame })} />`;
      const shineL = `<path ${attr({ d: `M ${eyeLeft.cx - 18} ${eyeLeft.cy - 12} L ${eyeLeft.cx - 2} ${eyeLeft.cy + 12}`, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: '0.35' })} />`;
      const shineR = `<path ${attr({ d: `M ${eyeRight.cx - 16} ${eyeRight.cy - 12} L ${eyeRight.cx} ${eyeRight.cy + 12}`, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: '0.35' })} />`;
      return `${lensL}${lensR}${bridge}${shineL}${shineR}`;
    }
    case 'monocle': {
      const gold = '#E8A317';
      const rim = `<circle ${attr({ cx: eyeRight.cx, cy: eyeRight.cy, r: 30, fill: '#FFFFFF', 'fill-opacity': '0.16', stroke: gold, 'stroke-width': 4.5 })} />`;
      const chain = `<path ${attr({ d: `M ${eyeRight.cx + 29} ${eyeRight.cy + 8} Q ${eyeRight.cx + 34} ${eyeRight.cy + 36} ${eyeRight.cx + 18} ${eyeRight.cy + 58}`, stroke: gold, 'stroke-width': 2.5, 'stroke-dasharray': '3 3', fill: 'none' })} />`;
      return `${rim}${chain}`;
    }
    default:
      return assertNever(eyewear);
  }
}
