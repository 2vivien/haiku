import { COLOR_PALETTE } from '../catalog';
import { adjustHex, attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Headwear non géré : ${String(val)}`);
}

/**
 * Génère le couvre-chef adapté aux oreilles et contenu dans les bornes du cadrage `bust`.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG du couvre-chef.
 */
export function renderHeadwear(ctx: PartContext): string {
  const { headwear, neckColor } = ctx.config;
  const accent = COLOR_PALETTE[neckColor];
  const darkAccent = adjustHex(accent, -0.25);

  switch (headwear) {
    case 'aucun':
      return '';
    case 'casquette': {
      const dome = `<path ${attr({ d: 'M 142 86 C 144 48, 256 48, 258 86 Z', fill: accent })} />`;
      const visor = `<path ${attr({ d: 'M 134 84 Q 208 72 288 92 Q 246 102 140 94 Z', fill: darkAccent })} />`;
      const button = `<circle ${attr({ cx: 200, cy: 55, r: 5, fill: darkAccent })} />`;
      return `${dome}${button}${visor}`;
    }
    case 'bonnet': {
      const pom = `<circle ${attr({ cx: 200, cy: 48, r: 10, fill: darkAccent })} />`;
      const body = `<path ${attr({ d: 'M 142 90 C 144 48, 256 48, 258 90 Z', fill: accent })} />`;
      const cuff = `<rect ${attr({ x: 138, y: 78, width: 124, height: 18, rx: 9, fill: darkAccent })} />`;
      return `${pom}${body}${cuff}`;
    }
    case 'paille': {
      const crown = `<path ${attr({ d: 'M 148 84 L 156 54 Q 200 48 244 54 L 252 84 Z', fill: '#F3C668' })} />`;
      const ribbon = `<rect ${attr({ x: 149, y: 74, width: 102, height: 9, rx: 3, fill: accent })} />`;
      const brim = `<ellipse ${attr({ cx: 200, cy: 86, rx: 90, ry: 13, fill: '#E8B44D' })} />`;
      return `${brim}${crown}${ribbon}`;
    }
    case 'couronne': {
      const crown = 'M 152 88 L 154 50 L 178 70 L 200 44 L 222 70 L 246 50 L 248 88 Z';
      const base = `<path ${attr({ d: crown, fill: '#FFC93C' })} />`;
      const band = `<rect ${attr({ x: 152, y: 80, width: 96, height: 10, rx: 4, fill: '#E89B0C' })} />`;
      const gem = `<circle ${attr({ cx: 200, cy: 70, r: 5, fill: '#E63946' })} />`;
      return `${base}${band}${gem}`;
    }
    case 'casque-audio': {
      const band = `<path ${attr({
        d: 'M 94 146 C 94 42, 306 42, 306 146',
        stroke: '#2B2825',
        'stroke-width': 11,
        'stroke-linecap': 'round',
        fill: 'none',
      })} />`;
      const cupL = `<rect ${attr({ x: 76, y: 126, width: 24, height: 48, rx: 12, fill: accent })} />`;
      const cupR = `<rect ${attr({ x: 300, y: 126, width: 24, height: 48, rx: 12, fill: accent })} />`;
      const padL = `<rect ${attr({ x: 94, y: 132, width: 8, height: 36, rx: 4, fill: '#2B2825' })} />`;
      const padR = `<rect ${attr({ x: 298, y: 132, width: 8, height: 36, rx: 4, fill: '#2B2825' })} />`;
      return `${band}${cupL}${cupR}${padL}${padR}`;
    }
    default:
      return assertNever(headwear);
  }
}
