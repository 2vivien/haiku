import type { AvatarConfig } from '@/features/avatar-engine/types';

/** Onglets de personnalisation du studio. */
export type StudioTabId =
  | 'corps'
  | 'visage'
  | 'pose'
  | 'tenue'
  | 'tete'
  | 'accessoires'
  | 'fond';

/** Slots de configuration pouvant être verrouillés lors d'un tirage aléatoire. */
export type LockableSlot = keyof Omit<AvatarConfig, 'v'>;

/** État des verrous par slot. */
export type SlotLocks = Partial<Record<LockableSlot, boolean>>;
