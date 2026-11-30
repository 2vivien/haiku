import { ANCHORS } from '../anchors';
import { SKIN_PALETTES, STATIC_COLORS } from '../catalog';
import { attr, linearGradient } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Pose non gérée : ${String(val)}`);
}

/** Résultat des bras séparé en couche arrière et couche avant. */
export interface ArmsLayers {
  back: string;
  front: string;
}

function armStroke(d: string, fillRef: string, width = 25): string {
  return `<path ${attr({
    d,
    stroke: fillRef,
    'stroke-width': width,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none',
  })} />`;
}

function rightArmDown(fillRef: string): string {
  const { x, y } = ANCHORS.shoulderRight;
  return armStroke(`M ${x - 2} ${y + 4} Q ${x + 26} ${y + 28} ${x + 16} ${y + 52}`, fillRef);
}

/**
 * Génère les bras gauche et droit pour les 6 poses de la mascotte.
 * @param ctx Contexte de rendu.
 * @returns Couches `back` et `front` pour respecter la superposition avec le torse.
 */
export function renderArms(ctx: PartContext): ArmsLayers {
  const { pose } = ctx.config;
  const palette = SKIN_PALETTES[ctx.config.skin];
  const gradId = `${ctx.prefix}_arm_grad`;
  const defs = `<defs>${linearGradient(gradId, [
    { offset: '0%', color: palette.base },
    { offset: '100%', color: palette.shade },
  ])}</defs>`;
  const fillRef = `url(#${gradId})`;
  const sl = ANCHORS.shoulderLeft;
  const sr = ANCHORS.shoulderRight;
  const motion = STATIC_COLORS.effectStroke;

  switch (pose) {
    case 'salut': {
      const leftUp = armStroke(`M ${sl.x + 2} ${sl.y + 4} Q ${sl.x - 30} ${sl.y - 18} ${sl.x - 50} ${sl.y - 44}`, fillRef, 26);
      const hand = `<circle ${attr({ cx: sl.x - 52, cy: sl.y - 47, r: 13, fill: palette.base })} />`;
      const lines = `<path ${attr({
        d: `M ${sl.x - 42} ${sl.y - 8} Q ${sl.x - 24} ${sl.y + 4} ${sl.x - 10} ${sl.y + 6}`,
        stroke: motion,
        'stroke-width': 2.5,
        'stroke-linecap': 'round',
        fill: 'none',
      })} />`;
      return { back: `${defs}${rightArmDown(fillRef)}`, front: `${leftUp}${hand}${lines}` };
    }
    case 'hanches': {
      const leftHip = armStroke(`M ${sl.x} ${sl.y + 4} Q ${sl.x - 32} ${sl.y + 22} ${sl.x - 6} ${sl.y + 42}`, fillRef, 24);
      const rightHip = armStroke(`M ${sr.x} ${sr.y + 4} Q ${sr.x + 32} ${sr.y + 22} ${sr.x + 6} ${sr.y + 42}`, fillRef, 24);
      return { back: defs, front: `${leftHip}${rightHip}` };
    }
    case 'pointer': {
      const leftPoint = armStroke(`M ${sl.x + 2} ${sl.y + 2} Q ${sl.x - 32} ${sl.y - 6} ${sl.x - 62} ${sl.y - 18}`, fillRef, 24);
      const finger = `<ellipse ${attr({
        cx: sl.x - 68,
        cy: sl.y - 21,
        rx: 10,
        ry: 7,
        fill: palette.base,
        transform: `rotate(20 ${sl.x - 68} ${sl.y - 21})`,
      })} />`;
      return { back: `${defs}${rightArmDown(fillRef)}`, front: `${leftPoint}${finger}` };
    }
    case 'bras-tendu': {
      const leftOut = armStroke(`M ${sl.x + 2} ${sl.y + 4} Q ${sl.x - 34} ${sl.y + 10} ${sl.x - 66} ${sl.y + 4}`, fillRef, 24);
      const palm = `<circle ${attr({ cx: sl.x - 68, cy: sl.y + 3, r: 12, fill: palette.base })} />`;
      return { back: `${defs}${rightArmDown(fillRef)}`, front: `${leftOut}${palm}` };
    }
    case 'pouce': {
      const leftReach = armStroke(`M ${sl.x + 2} ${sl.y + 6} Q ${sl.x - 34} ${sl.y + 12} ${sl.x - 58} ${sl.y - 6}`, fillRef, 25);
      const fist = `<circle ${attr({ cx: sl.x - 60, cy: sl.y - 8, r: 13, fill: palette.base })} />`;
      const thumb = `<ellipse ${attr({
        cx: sl.x - 63,
        cy: sl.y - 22,
        rx: 6.5,
        ry: 10,
        fill: palette.light,
        transform: `rotate(-12 ${sl.x - 63} ${sl.y - 22})`,
      })} />`;
      return { back: `${defs}${rightArmDown(fillRef)}`, front: `${leftReach}${fist}${thumb}` };
    }
    case 'poings': {
      const leftFlex = armStroke(`M ${sl.x} ${sl.y + 4} Q ${sl.x - 36} ${sl.y + 14} ${sl.x - 34} ${sl.y + 42}`, fillRef, 25);
      const rightFlex = armStroke(`M ${sr.x} ${sr.y + 4} Q ${sr.x + 36} ${sr.y + 14} ${sr.x + 34} ${sr.y + 42}`, fillRef, 25);
      const fistL = `<circle ${attr({ cx: sl.x - 34, cy: sl.y + 45, r: 13, fill: palette.shade })} />`;
      const fistR = `<circle ${attr({ cx: sr.x + 34, cy: sr.y + 45, r: 13, fill: palette.shade })} />`;
      return { back: defs, front: `${leftFlex}${rightFlex}${fistL}${fistR}` };
    }
    default:
      return assertNever(pose);
  }
}
