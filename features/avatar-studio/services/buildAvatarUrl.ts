import { encodeConfig } from '@/features/avatar-engine/config-code';
import { normalizeQueryEntries } from '@/features/avatar-engine/schema';
import type { AvatarConfig, FormatId, RenderOptions } from '@/features/avatar-engine/types';

export interface BuildAvatarUrlArgs {
  seed: string;
  isCustom: boolean;
  config: AvatarConfig;
  options: RenderOptions;
  format?: FormatId;
  origin?: string;
}

/**
 * Construit l'URL normalisée de l'API `/api/avatar` en partageant la logique de `avatar-engine/schema`.
 * Utilise `code` si l'avatar a été personnalisé manuellement, ou `seed` sinon.
 * @param args Paramètres courants du studio.
 * @returns Chemin relatif ou URL absolue prête pour `<img>` ou téléchargement.
 */
export function buildAvatarUrl(args: BuildAvatarUrlArgs): string {
  const { seed, isCustom, config, options, format = 'svg', origin = '' } = args;
  const entries: Record<string, string | number | undefined> = {
    format,
    size: options.size,
    framing: options.framing,
    shape: options.shape,
    transparent: options.transparent ? '1' : '0',
  };

  if (isCustom) {
    entries.code = encodeConfig(config);
  } else {
    entries.seed = seed.trim() || 'default';
  }

  const qs = normalizeQueryEntries(entries);
  const path = qs ? `/api/avatar?${qs}` : '/api/avatar';
  return origin ? `${origin}${path}` : path;
}
