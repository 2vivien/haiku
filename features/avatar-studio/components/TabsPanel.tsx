'use client';

import { useState } from 'react';
import { STUDIO_TABS } from '../labels';
import type { StudioTabId } from '../types';
import { TabContent } from './TabContent';

/** Panneau à onglets pour personnaliser tous les slots de la mascotte. */
export function TabsPanel() {
  const [tab, setTab] = useState<StudioTabId>('visage');

  return (
    <div className="flex flex-col gap-5">
      <div
        role="tablist"
        aria-label="Catégories de personnalisation"
        className="flex flex-wrap gap-1.5 border-b border-[#2D2822] pb-3"
      >
        {STUDIO_TABS.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C] ${
                active
                  ? 'bg-[#FF9F1C] text-[#11100E]'
                  : 'bg-[#181613] text-[#B5AB99] hover:text-[#FAF5E8]'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <TabContent tab={tab} />
    </div>
  );
}
