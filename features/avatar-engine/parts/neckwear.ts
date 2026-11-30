import { ANCHORS } from '../anchors';
import { COLOR_PALETTE } from '../catalog';
import { adjustHex, attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Neckwear non géré : ${String(val)}`);
}

/**
 * Génère l'accessoire de cou (cravate, nœud papillon, écharpe ou aucun).
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG de la tenue de cou.
 */
export function renderNeckwear(ctx: PartContext): string {
  const { neckwear, neckColor } = ctx.config;
  const color = COLOR_PALETTE[neckColor];
  const shade = adjustHex(color, -0.22);
  const light = adjustHex(color, 0.18);
  const { cx, cy } = ANCHORS.neckKnot;

  switch (neckwear) {
    case 'cravate': {
      const blade = `M ${cx - 5} ${cy + 6} L ${cx + 5} ${cy + 6} L ${cx + 12} ${cy + 40} L ${cx} ${cy + 56} L ${cx - 12} ${cy + 40} Z`;
      const knot = `M ${cx - 9} ${cy - 3} Q ${cx} ${cy - 6} ${cx + 9} ${cy - 3} L ${cx + 6} ${cy + 9} Q ${cx} ${cy + 11} ${cx - 6} ${cy + 9} Z`;
      return `<path ${attr({ d: blade, fill: color })} /><path ${attr({
        d: `M ${cx} ${cy + 6} L ${cx + 5} ${cy + 6} L ${cx + 12} ${cy + 40} L ${cx} ${cy + 56} Z`,
        fill: shade,
        opacity: '0.45',
      })} /><path ${attr({ d: knot, fill: shade })} />`;
    }
    case 'noeud': {
      const wingL = `M ${cx - 3} ${cy + 2} L ${cx - 26} ${cy - 10} Q ${cx - 30} ${cy + 2} ${cx - 26} ${cy + 14} Z`;
      const wingR = `M ${cx + 3} ${cy + 2} L ${cx + 26} ${cy - 10} Q ${cx + 30} ${cy + 2} ${cx + 26} ${cy + 14} Z`;
      const center = `<rect ${attr({ x: cx - 7, y: cy - 5, width: 14, height: 14, rx: 5, fill: shade })} />`;
      return `<path ${attr({ d: wingL, fill: color })} /><path ${attr({ d: wingR, fill: color })} />${center}`;
    }
    case 'echarpe': {
      const wrap = `<rect ${attr({ x: cx - 44, y: cy - 10, width: 88, height: 22, rx: 11, fill: color })} />`;
      const stripe = `<rect ${attr({ x: cx - 40, y: cy - 3, width: 80, height: 6, rx: 3, fill: light, opacity: '0.55' })} />`;
      const tail = `<path ${attr({
        d: `M ${cx + 12} ${cy + 6} L ${cx + 30} ${cy + 6} L ${cx + 34} ${cy + 46} Q ${cx + 22} ${cy + 52} ${cx + 14} ${cy + 46} Z`,
        fill: shade,
      })} />`;
      return `${tail}${wrap}${stripe}`;
    }
    case 'aucun':
      return '';
    default:
      return assertNever(neckwear);
  }
}
