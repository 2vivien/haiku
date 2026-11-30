import { create } from 'zustand';
import { applyCoherenceRules, seedToConfig } from '@/features/avatar-engine/seed-to-config';
import type { AvatarConfig, RenderOptions } from '@/features/avatar-engine/types';
import { generateHaikuSeeds } from '../services/haikuSeeds';
import type { LockableSlot, SlotLocks } from '../types';

function mergeWithLocks(
  nextConfig: AvatarConfig,
  prevConfig: AvatarConfig,
  locks: SlotLocks,
): AvatarConfig {
  const merged: AvatarConfig = {
    ...nextConfig,
    skin: locks.skin ? prevConfig.skin : nextConfig.skin,
    expression: locks.expression ? prevConfig.expression : nextConfig.expression,
    pose: locks.pose ? prevConfig.pose : nextConfig.pose,
    tilt: locks.tilt ? prevConfig.tilt : nextConfig.tilt,
    neckwear: locks.neckwear ? prevConfig.neckwear : nextConfig.neckwear,
    neckColor: locks.neckColor ? prevConfig.neckColor : nextConfig.neckColor,
    headwear: locks.headwear ? prevConfig.headwear : nextConfig.headwear,
    eyewear: locks.eyewear ? prevConfig.eyewear : nextConfig.eyewear,
    prop: locks.prop ? prevConfig.prop : nextConfig.prop,
    effects: locks.effects ? prevConfig.effects : nextConfig.effects,
    bg: locks.bg ? prevConfig.bg : nextConfig.bg,
  };
  return applyCoherenceRules(merged);
}

interface AvatarStudioState {
  seed: string;
  isCustom: boolean;
  config: AvatarConfig;
  options: RenderOptions;
  locks: SlotLocks;
  gallerySeeds: string[];
  galleryBatch: number;
  setSeed: (seed: string) => void;
  randomize: () => void;
  setSlot: <K extends LockableSlot>(slot: K, value: AvatarConfig[K]) => void;
  toggleLock: (slot: LockableSlot) => void;
  setOption: <K extends keyof RenderOptions>(key: K, value: RenderOptions[K]) => void;
  loadFromSeed: (seed: string) => void;
  regenerateGallery: () => void;
}

const INITIAL_SEED = 'brise-calme';

/** Store Zustand centralisant la configuration courante du studio et les verrous de slots. */
export const useAvatarStore = create<AvatarStudioState>((set) => ({
  seed: INITIAL_SEED,
  isCustom: false,
  config: seedToConfig(INITIAL_SEED),
  options: { size: 256, framing: 'bust', shape: 'circle', transparent: false },
  locks: {},
  gallerySeeds: generateHaikuSeeds(1),
  galleryBatch: 1,

  setSeed: (seed) =>
    set((state) => {
      const hasLocks = Object.values(state.locks).some(Boolean);
      const next = mergeWithLocks(seedToConfig(seed), state.config, state.locks);
      return { seed, config: next, isCustom: hasLocks };
    }),

  randomize: () =>
    set((state) => {
      const pool = generateHaikuSeeds(state.galleryBatch + Math.floor(Math.random() * 100) + 1);
      const randomSeed = pool[Math.floor(Math.random() * pool.length)] ?? 'lune-ambre';
      const hasLocks = Object.values(state.locks).some(Boolean);
      const next = mergeWithLocks(seedToConfig(randomSeed), state.config, state.locks);
      return { seed: randomSeed, config: next, isCustom: hasLocks };
    }),

  setSlot: (slot, value) =>
    set((state) => ({
      isCustom: true,
      config: applyCoherenceRules({ ...state.config, [slot]: value }),
    })),

  toggleLock: (slot) =>
    set((state) => ({
      locks: { ...state.locks, [slot]: !state.locks[slot] },
    })),

  setOption: (key, value) =>
    set((state) => ({
      options: { ...state.options, [key]: value },
    })),

  loadFromSeed: (seed) =>
    set(() => ({
      seed,
      isCustom: false,
      locks: {},
      config: seedToConfig(seed),
    })),

  regenerateGallery: () =>
    set((state) => {
      const nextBatch = state.galleryBatch + 1;
      return { galleryBatch: nextBatch, gallerySeeds: generateHaikuSeeds(nextBatch) };
    }),
}));
