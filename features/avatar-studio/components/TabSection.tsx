'use client';

import type { ReactNode } from 'react';
import type { LockableSlot } from '../types';
import { LockButton } from './LockButton';

interface TabSectionProps {
  title: string;
  slot: LockableSlot;
  children: ReactNode;
}

/** Bloc de section d'onglet avec titre et bouton de verrouillage du slot. */
export function TabSection({ title, slot, children }: TabSectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold text-[#FAF5E8]">{title}</h3>
        <LockButton slot={slot} label={title} />
      </div>
      {children}
    </section>
  );
}
