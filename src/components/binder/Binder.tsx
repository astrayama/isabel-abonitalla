'use client';

import React, { useEffect, useState } from 'react';
import { binderTabs } from '@/data/profile';
import { cn } from '@/lib/utils';

const tabTone: Record<string, string> = {
  pink: 'bg-pink-deep text-white',
  cyan: 'bg-cyan text-ink',
  lilac: 'bg-lilac text-ink',
  lemon: 'bg-lemon text-ink',
  mint: 'bg-mint text-ink',
};

// The binder: one long dotted page with ring holes on the left and index tabs pinned to the right edge.
// On the home page the tabs track which page you're reading; elsewhere they link back into the home binder.
export default function Binder({ children, home = true }: { children: React.ReactNode; home?: boolean }) {
  const [active, setActive] = useState<string>(binderTabs[0].id);

  useEffect(() => {
    if (!home) return;
    const pages = binderTabs
      .map((tab) => document.getElementById(`page-${tab.id}`))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id.replace('page-', ''));
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    pages.forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, [home]);

  return (
    <div className="mx-auto w-full max-w-[1240px] px-1.5 py-2 sm:px-6 sm:py-8">
      <div className="relative flex">
        <div className="binder-paper relative min-w-0 flex-1 rounded-[20px] shadow-[0_2px_0_rgba(43,29,63,0.05),0_30px_60px_-30px_rgba(43,29,63,0.45)] sm:rounded-[28px]">
          <div aria-hidden="true" className="ring-holes absolute inset-y-0 left-0 w-[22px] sm:w-[52px]" />
          <div className="pr-3 pl-[26px] sm:pr-10 sm:pl-[72px] lg:pr-14">{children}</div>
        </div>

        <nav aria-label="Binder pages" className="relative w-[44px] flex-none sm:w-[56px]">
          <ul className="sticky top-3 m-0 flex list-none flex-col gap-1.5 p-0 pt-5 sm:top-6 sm:gap-2 sm:pt-10">
            {binderTabs.map((tab) => {
              const isActive = home && active === tab.id;
              return (
                <li key={tab.id}>
                  <a
                    href={home ? `#page-${tab.id}` : `/#page-${tab.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'flex h-[68px] items-center justify-center rounded-r-[14px] font-black text-[15px] tracking-[0.04em] no-underline transition-[width,box-shadow] duration-200 sm:h-[84px] sm:text-base',
                      tabTone[tab.tint],
                      isActive
                        ? 'w-[44px] shadow-[3px_4px_10px_-4px_rgba(43,29,63,0.5)] sm:w-[56px]'
                        : 'w-[36px] opacity-95 shadow-[2px_2px_6px_-4px_rgba(43,29,63,0.4)] hover:w-[42px] sm:w-[46px] sm:hover:w-[52px]'
                    )}
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    {tab.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
