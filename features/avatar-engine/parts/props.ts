import { attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Prop non géré : ${String(val)}`);
}

/**
 * Génère l'accessoire tenu ou flottant (`etoile`, `coeur`, `drapeau`) dans les bornes visibles.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG de l'accessoire.
 */
export function renderProps(ctx: PartContext): string {
  const { prop } = ctx.config;
  const cx = ctx.options.framing === 'bust' ? 104 : 92;
  const cy = ctx.options.framing === 'bust' ? 248 : 226;

  switch (prop) {
    case 'aucun':
      return '';
    case 'etoile': {
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const angle = (-Math.PI / 2) + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? 18 : 8.5;
        pts.push(`${(cx + Math.cos(angle) * r).toFixed(1)},${(cy + Math.sin(angle) * r).toFixed(1)}`);
      }
      return `<polygon ${attr({ points: pts.join(' '), fill: '#FFD147', stroke: '#E09F00', 'stroke-width': 2 })} />`;
    }
    case 'coeur': {
      const d = `M ${cx} ${cy + 14} C ${cx - 22} ${cy - 2}, ${cx - 20} ${cy - 20}, ${cx} ${cy - 7} C ${cx + 20} ${cy - 20}, ${cx + 22} ${cy - 2}, ${cx} ${cy + 14} Z`;
      return `<path ${attr({ d, fill: '#FF4D6D' })} />`;
    }
    case 'drapeau': {
      const pole = `<line ${attr({ x1: cx, y1: cy + 20, x2: cx, y2: cy - 26, stroke: '#5A4634', 'stroke-width': 4, 'stroke-linecap': 'round' })} />`;
      const cloth = `<path ${attr({ d: `M ${cx + 2} ${cy - 24} L ${cx + 32} ${cy - 14} L ${cx + 2} ${cy - 4} Z`, fill: '#FF5A36' })} />`;
      return `${pole}${cloth}`;
    }
    default:
      return assertNever(prop);
  }
}
