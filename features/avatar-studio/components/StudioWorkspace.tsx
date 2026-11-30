'use client';

import { useCallback, useState, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { AvatarPreview } from './AvatarPreview';
import { Gallery } from './Gallery';
import { OutputPanel } from './OutputPanel';
import { SeedBar } from './SeedBar';
import { StudioHeader } from './StudioHeader';
import { TabsPanel } from './TabsPanel';

/** Espace de travail principal du studio d'avatars mascotte. */
export function StudioWorkspace({ hero }: { hero: ReactNode }) {
  const [toast, setToast] = useState<string | null>(null);
  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2400);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#11100E] text-[#FAF5E8]">
        <StudioHeader />
        <main id="studio" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
          {hero}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-6 flex flex-col gap-5">
              <AvatarPreview />
              <OutputPanel onNotify={notify} />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-6 rounded-xl bg-[#181613] border border-[#2D2822] p-6">
              <SeedBar />
              <TabsPanel />
            </div>
          </div>
          <Gallery />
        </main>
        {toast ? (
          <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#FF9F1C] text-[#11100E] text-xs font-semibold shadow-lg">
            {toast}
          </div>
        ) : null}
      </div>
    </MotionConfig>
  );
}
