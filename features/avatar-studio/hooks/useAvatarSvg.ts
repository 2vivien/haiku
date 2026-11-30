import { useMemo } from 'react';
import { renderAvatarSvg } from '@/features/avatar-engine/render';
import type { AvatarConfig, RenderOptions } from '@/features/avatar-engine/types';

/**
 * Calcule le SVG de l'avatar côté client de façon mémoïsée (zéro requête réseau).
 * @param config Configuration courante de l'avatar.
 * @param options Options de rendu géométrique.
 * @returns Chaîne SVG prête à être encodée en data URI.
 */
export function useAvatarSvg(config: AvatarConfig, options: RenderOptions): string {
  return useMemo(() => renderAvatarSvg(config, options), [config, options]);
}
