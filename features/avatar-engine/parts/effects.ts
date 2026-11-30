import { STATIC_COLORS } from '../catalog';
import { attr } from '../svg-utils';
import type { EffectId, ExpressionId, PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Effet non géré : ${String(val)}`);
}

function resolveAutoEffect(expression: ExpressionId): Exclude<EffectId, 'auto'> {
  switch (expression) {
    case 'content':
      return 'joie';
    case 'wow':
      return 'etincelles';
    case 'fache':
      return 'vapeur';
    case 'joyeux':
    case 'cool':
    case 'confiant':
      return 'aucun';
    default:
      return assertNever(expression);
  }
}

function sparkle(cx: number, cy: number, r: number, color: string): string {
  return `<path ${attr({
    d: `M ${cx} ${cy - r} Q ${cx + 1.5} ${cy - 1.5} ${cx + r} ${cy} Q ${cx + 1.5} ${cy + 1.5} ${cx} ${cy + r} Q ${cx - 1.5} ${cy + 1.5} ${cx - r} ${cy} Q ${cx - 1.5} ${cy - 1.5} ${cx} ${cy - r} Z`,
    fill: color,
  })} />`;
}

/**
 * Génère les effets graphiques autour du personnage (`etincelles`, `vapeur`, `joie`).
 * Reste contenu dans le cadrage `bust` (70..330 × 40..300) pour éviter tout rognage.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG des effets.
 */
export function renderEffects(ctx: PartContext): string {
  const resolved =
    ctx.config.effects === 'auto' ? resolveAutoEffect(ctx.config.expression) : ctx.config.effects;
  const stroke = STATIC_COLORS.effectStroke;

  switch (resolved) {
    case 'aucun':
      return '';
    case 'etincelles':
      return (
        sparkle(96, 86, 8, stroke) +
        sparkle(304, 88, 9, stroke) +
        `<circle ${attr({ cx: 88, cy: 112, r: 2.5, fill: stroke })} />` +
        `<circle ${attr({ cx: 312, cy: 116, r: 2.5, fill: stroke })} />`
      );
    case 'joie': {
      const burstL = `M 88 86 L 104 70 M 88 70 L 104 86`;
      const burstR = `M 296 86 L 312 70 M 296 70 L 312 86`;
      return `<path ${attr({
        d: `${burstL} ${burstR}`,
        stroke,
        'stroke-width': 3.2,
        'stroke-linecap': 'round',
      })} />`;
    }
    case 'vapeur': {
      const puffL = 'M 102 68 C 92 68, 90 54, 102 52 C 106 43, 122 44, 124 54 C 134 56, 132 68, 120 68 Z';
      const puffR = 'M 280 68 C 268 68, 266 56, 276 54 C 278 44, 294 43, 298 52 C 310 54, 308 68, 298 68 Z';
      const veinL = 'M 86 164 L 93 170 L 86 176';
      const veinR = 'M 314 164 L 307 170 L 314 176';
      return (
        `<path ${attr({ d: puffL, stroke, 'stroke-width': 2.6, fill: '#FFFFFF', 'fill-opacity': '0.85' })} />` +
        `<path ${attr({ d: puffR, stroke, 'stroke-width': 2.6, fill: '#FFFFFF', 'fill-opacity': '0.85' })} />` +
        `<path ${attr({ d: `${veinL} ${veinR}`, stroke, 'stroke-width': 2.8, 'stroke-linecap': 'round', fill: 'none' })} />`
      );
    }
    default:
      return assertNever(resolved);
  }
}
