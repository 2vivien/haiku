/**
 * Coordonnées de référence figées de la mascotte (repère 400×400).
 * Basé sur docs/03-DESIGN-MASCOTTE.md §3 et docs/reference/pose.jpeg.
 */
export const ANCHORS = {
  viewBoxFull: '0 0 400 400',
  viewBoxBust: '70 40 260 260',
  bustBounds: { x: 70, y: 40, width: 260, height: 260 },
  fullBounds: { x: 0, y: 0, width: 400, height: 400 },
  head: { cx: 200, cy: 152, width: 244, height: 162, rx: 74, pivotX: 200, pivotY: 215 },
  earLeft: { cx: 128, cy: 78, rx: 28, ry: 26 },
  earRight: { cx: 272, cy: 78, rx: 28, ry: 26 },
  eyeLeft: { cx: 160, cy: 150 },
  eyeRight: { cx: 240, cy: 150 },
  browLeft: { cx: 158, cy: 118 },
  browRight: { cx: 242, cy: 118 },
  mouth: { cx: 200, cy: 188 },
  cheekLeft: { cx: 132, cy: 184 },
  cheekRight: { cx: 268, cy: 184 },
  torso: { cx: 200, cy: 286, width: 92, height: 108, rx: 44 },
  neckKnot: { cx: 200, cy: 238 },
  shoulderLeft: { x: 160, y: 250 },
  shoulderRight: { x: 240, y: 250 },
  footLeft: { cx: 176, cy: 350 },
  footRight: { cx: 224, cy: 350 },
  groundShadow: { cx: 200, cy: 364, rx: 70, ry: 10 },
} as const;
