import { ANCHORS } from '../anchors';
import { COLOR_PALETTE } from '../catalog';
import { adjustHex, attr, linearGradient } from '../svg-utils';
import type { PartContext } from '../types';

/**
 * Génère l'arrière-plan SVG (`solid`, `gradient`, `rays` ou `dots`) sauf si `transparent` est actif.
 * @param ctx Contexte de rendu de l'avatar.
 * @returns Fragment SVG d'arrière-plan (defs + formes).
 */
export function renderBackground(ctx: PartContext): string {
  if (ctx.options.transparent) return '';

  const { bg } = ctx.config;
  const primary = COLOR_PALETTE[bg.color];
  const secondary = bg.color2 ? COLOR_PALETTE[bg.color2] : adjustHex(primary, -0.22);
  const { x, y, width, height } = ANCHORS.fullBounds;

  if (bg.kind === 'solid') {
    const soft = adjustHex(primary, 0.72);
    return `<rect ${attr({ x, y, width, height, fill: soft })} />`;
  }

  if (bg.kind === 'gradient') {
    const gradId = `${ctx.prefix}_bg_grad`;
    const c1 = adjustHex(primary, 0.78);
    const c2 = adjustHex(secondary, 0.45);
    return `<defs>${linearGradient(gradId, [
      { offset: '0%', color: c1 },
      { offset: '100%', color: c2 },
    ], { x1: '0%', y1: '0%', x2: '100%', y2: '100%' })}</defs><rect ${attr({
      x,
      y,
      width,
      height,
      fill: `url(#${gradId})`,
    })} />`;
  }

  if (bg.kind === 'rays') {
    const base = adjustHex(primary, 0.76);
    const ray = adjustHex(primary, 0.56);
    const cx = ctx.options.framing === 'bust' ? 200 : 200;
    const cy = ctx.options.framing === 'bust' ? 170 : 210;
    const rays: string[] = [];
    for (let i = 0; i < 12; i++) {
      const a1 = (i * 30 * Math.PI) / 180;
      const a2 = ((i * 30 + 14) * Math.PI) / 180;
      const r = 360;
      const x1 = (cx + Math.cos(a1) * r).toFixed(1);
      const y1 = (cy + Math.sin(a1) * r).toFixed(1);
      const x2 = (cx + Math.cos(a2) * r).toFixed(1);
      const y2 = (cy + Math.sin(a2) * r).toFixed(1);
      rays.push(`<path d="M ${cx} ${cy} L ${x1} ${y1} L ${x2} ${y2} Z" fill="${ray}" opacity="0.55" />`);
    }
    return `<rect ${attr({ x, y, width, height, fill: base })} />${rays.join('')}`;
  }

  const patId = `${ctx.prefix}_bg_dots`;
  const base = adjustHex(primary, 0.8);
  const dot = adjustHex(primary, 0.4);
  return `<defs><pattern ${attr({
    id: patId,
    width: 28,
    height: 28,
    patternUnits: 'userSpaceOnUse',
  })}><circle cx="8" cy="8" r="3" fill="${dot}" opacity="0.4" /><circle cx="22" cy="22" r="2.2" fill="${dot}" opacity="0.3" /></pattern></defs><rect ${attr({
    x,
    y,
    width,
    height,
    fill: base,
  })} /><rect ${attr({ x, y, width, height, fill: `url(#${patId})` })} />`;
}
