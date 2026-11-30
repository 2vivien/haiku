import { SKIN_PALETTES } from '../catalog';
import { attr, linearGradient } from '../svg-utils';
import type { PartContext } from '../types';

/**
 * Génère la tête large et arrondie de la mascotte avec un dégradé vertical doux.
 * Utilise `userSpaceOnUse` pour fusionner visuellement la tête et les oreilles sans couture.
 * @param ctx Contexte de rendu.
 * @returns Fragment SVG de la tête.
 */
export function renderHead(ctx: PartContext): string {
  const palette = SKIN_PALETTES[ctx.config.skin];
  const gradId = `${ctx.prefix}_head_grad`;

  const defs = `<defs>${linearGradient(
    gradId,
    [
      { offset: '0%', color: palette.light },
      { offset: '55%', color: palette.base },
      { offset: '100%', color: palette.shade },
    ],
    { x1: '200', y1: '54', x2: '200', y2: '234' },
  ).replace('<linearGradient ', '<linearGradient gradientUnits="userSpaceOnUse" ')}</defs>`;

  const headPath = [
    'M 200 78',
    'C 256 78, 304 100, 316 144',
    'C 328 188, 304 226, 250 231',
    'C 220 234, 180 234, 150 231',
    'C 96 226, 72 188, 84 144',
    'C 96 100, 144 78, 200 78',
    'Z',
  ].join(' ');

  return `${defs}<path ${attr({ d: headPath, fill: `url(#${gradId})` })} />`;
}
