import { ANCHORS } from '../anchors';
import { STATIC_COLORS } from '../catalog';
import { attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Expression non gérée : ${String(val)}`);
}

/**
 * Génère la bouche et la langue selon l'expression faciale.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG de la bouche.
 */
export function renderMouth(ctx: PartContext): string {
  const { expression } = ctx.config;
  const { cx, cy } = ANCHORS.mouth;
  const inside = STATIC_COLORS.mouthInside;
  const tongue = STATIC_COLORS.tongue;
  const dark = STATIC_COLORS.eyeDark;

  switch (expression) {
    case 'joyeux': {
      const outer = `M ${cx - 24} ${cy - 4} Q ${cx} ${cy - 10} ${cx + 24} ${cy - 4} C ${cx + 24} ${cy + 24}, ${cx - 24} ${cy + 24}, ${cx - 24} ${cy - 4} Z`;
      const tonguePath = `M ${cx - 13} ${cy + 11} Q ${cx} ${cy + 2} ${cx + 13} ${cy + 11} Q ${cx} ${cy + 21} ${cx - 13} ${cy + 11} Z`;
      return `<path ${attr({ d: outer, fill: inside })} /><path ${attr({ d: tonguePath, fill: tongue })} />`;
    }
    case 'content': {
      const outer = `M ${cx - 17} ${cy - 2} Q ${cx - 7} ${cy - 6} ${cx} ${cy - 1} Q ${cx + 7} ${cy - 6} ${cx + 17} ${cy - 2} C ${cx + 16} ${cy + 18}, ${cx - 16} ${cy + 18}, ${cx - 17} ${cy - 2} Z`;
      const tonguePath = `M ${cx - 9} ${cy + 8} Q ${cx} ${cy + 2} ${cx + 9} ${cy + 8} Q ${cx} ${cy + 15} ${cx - 9} ${cy + 8} Z`;
      return `<path ${attr({ d: outer, fill: inside })} /><path ${attr({ d: tonguePath, fill: tongue })} />`;
    }
    case 'cool':
      return `<path ${attr({
        d: `M ${cx - 13} ${cy - 1} Q ${cx} ${cy + 11} ${cx + 13} ${cy - 1}`,
        stroke: inside,
        'stroke-width': 4.5,
        'stroke-linecap': 'round',
        fill: 'none',
      })} />`;
    case 'wow': {
      const outer = `<ellipse ${attr({ cx, cy: cy + 5, rx: 16, ry: 22, fill: inside })} />`;
      const tonguePath = `<ellipse ${attr({ cx, cy: cy + 17, rx: 10, ry: 8, fill: tongue })} />`;
      return `${outer}${tonguePath}`;
    }
    case 'confiant':
      return (
        `<path ${attr({
          d: `M ${cx - 18} ${cy - 2} Q ${cx} ${cy + 14} ${cx + 18} ${cy - 2}`,
          stroke: inside,
          'stroke-width': 4.8,
          'stroke-linecap': 'round',
          fill: 'none',
        })} />` +
        `<path ${attr({
          d: `M ${cx + 17} ${cy - 6} Q ${cx + 21} ${cy - 1} ${cx + 16} ${cy + 3}`,
          stroke: inside,
          'stroke-width': 3.5,
          'stroke-linecap': 'round',
          fill: 'none',
        })} />`
      );
    case 'fache':
      return (
        `<path ${attr({
          d: `M ${cx - 26} ${cy + 11} Q ${cx} ${cy + 2} ${cx + 26} ${cy + 11}`,
          stroke: dark,
          'stroke-width': 4,
          'stroke-linecap': 'round',
          fill: 'none',
        })} />` +
        `<path ${attr({
          d: `M ${cx - 26} ${cy + 7} L ${cx - 26} ${cy + 15} M ${cx + 26} ${cy + 7} L ${cx + 26} ${cy + 15}`,
          stroke: dark,
          'stroke-width': 3,
          'stroke-linecap': 'round',
        })} />`
      );
    default:
      return assertNever(expression);
  }
}
