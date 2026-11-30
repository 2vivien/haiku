import { ANCHORS } from '../anchors';
import { STATIC_COLORS } from '../catalog';
import { attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Expression non gérée : ${String(val)}`);
}

/**
 * Génère les joues rosées/orangées selon l'expression (marquées sur `fache`, douces sur `joyeux`).
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG des joues ou chaîne vide.
 */
export function renderCheeks(ctx: PartContext): string {
  const { expression } = ctx.config;
  const { cheekLeft, cheekRight } = ANCHORS;

  const drawCheeks = (rx: number, ry: number, opacity: string, color: string) =>
    `<ellipse ${attr({ cx: cheekLeft.cx, cy: cheekLeft.cy, rx, ry, fill: color, opacity })} />` +
    `<ellipse ${attr({ cx: cheekRight.cx, cy: cheekRight.cy, rx, ry, fill: color, opacity })} />`;

  switch (expression) {
    case 'fache':
      return drawCheeks(26, 22, '0.8', STATIC_COLORS.cheeksAngry);
    case 'joyeux':
      return drawCheeks(16, 10, '0.28', STATIC_COLORS.cheeksAngry);
    case 'content':
      return drawCheeks(16, 10, '0.25', STATIC_COLORS.cheeksAngry);
    case 'cool':
    case 'wow':
    case 'confiant':
      return '';
    default:
      return assertNever(expression);
  }
}
