import React from 'react';
import { Sticker, type Tone } from './Sticker';
import { cn } from '@/lib/utils';

// Each binder page opens with its title as a puffy label sticker
export function PageTitle({
  id,
  tone,
  tilt = -2,
  children,
  aside,
  className,
}: {
  id: string;
  tone: Tone;
  tilt?: number;
  children: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-end gap-x-6 gap-y-3', className)}>
      <Sticker
        as="h2"
        id={id}
        tone={tone}
        tilt={tilt}
        puffy
        className="inline-block rounded-[22px] px-5 pt-2.5 pb-3.5 text-[clamp(28px,6vw,44px)] leading-[1.05] font-black tracking-[-0.01em]"
      >
        {children}
      </Sticker>
      {aside && <p className="m-0 max-w-[46ch] pb-1 font-hand text-[19px] leading-snug text-ink-soft">{aside}</p>}
    </div>
  );
}

// A perforated tear line between binder pages
export function PageBreak() {
  return <hr aria-hidden="true" className="my-14 border-0 border-t-[3px] border-dashed border-[#f0cfe0] sm:my-20" />;
}
