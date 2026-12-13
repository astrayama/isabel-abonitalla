import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { achievements } from '@/data/achievements';
import { news, type NewsItem } from '@/data/news';
import { Deco, Sticker, StarSticker, Washi } from './Sticker';
import { PageTitle } from './PageTitle';
import { cn } from '@/lib/utils';

// Stickers come in a few cuts so the sheet doesn't read as a grid of identical cards
const cuts = [
  { shape: 'rounded-[48px] px-8 py-7 sm:col-span-2', tilt: -1.5 },
  { shape: 'rounded-[22px] p-5', tilt: 1.5 },
  { shape: 'rounded-[22px] p-5', tilt: -1 },
  { shape: 'rounded-[28px_8px_28px_8px] p-5', tilt: 1 },
  { shape: 'rounded-[22px] p-5 sm:col-span-2', tilt: -0.5 },
  { shape: 'rounded-[8px_28px_8px_28px] p-5', tilt: 1.5 },
];

// Clippings alternate between plain paper and pale washes so the list doesn't read as a uniform grid
const pressTint = ['', 'bg-lilac-wash', '', 'bg-cyan-wash', 'bg-pink-wash', ''];

const yearOf = (item: NewsItem) => Number(item.date?.match(/\d{4}/)?.[0] ?? 0);

export default function WinsPage() {
  const press = [...news].sort((a, b) => yearOf(b) - yearOf(a));
  return (
    <section id="page-wins" aria-labelledby="wins-title" className="relative scroll-mt-4">
      <PageTitle id="wins-title" tone="lemon" tilt={-2} aside="awards, numbers and talks, collected since high school.">
        wins &amp; press
      </PageTitle>
      <StarSticker className="top-1 right-3 size-10 text-pink" />
      <Deco shape="flower" className="top-14 right-2 hidden size-11 xl:block" />

      <ul className="m-0 mt-10 grid list-none grid-flow-row-dense grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {achievements.map((item, i) => {
          const cut = cuts[i % cuts.length];
          const Icon = item.icon;
          return (
            <Sticker
              key={item.title}
              as="li"
              tone={item.tint}
              tilt={cut.tilt}
              puffy={i % 4 === 0}
              className={cn('flex flex-col items-center justify-center gap-2 text-center', cut.shape)}
            >
              <Icon className="size-6 flex-none" aria-hidden="true" />
              <div className="flex min-w-0 flex-col items-center">
                <p className="m-0 text-[30px] leading-none font-black tracking-[-0.01em] tabular-nums sm:text-[34px]">{item.value}</p>
                <p className="m-0 mt-1.5 text-[17px] leading-tight font-black">{item.title}</p>
                <p className="m-0 mt-1.5 text-[15px] leading-snug font-medium">{item.detail}</p>
              </div>
            </Sticker>
          );
        })}
      </ul>

      <h3 className="relative m-0 mt-16 w-fit text-[22px] font-black sm:text-2xl">
        in the press
        <Deco shape="heart" face className="top-1/2 -right-12 size-9 -translate-y-1/2 rotate-6" />
      </h3>
      <p className="m-0 mt-1 max-w-[60ch] text-[16px] text-muted">Talks, interviews and articles, newest first.</p>
      <ol className="m-0 mt-7 list-none columns-1 gap-6 p-0 md:columns-2 xl:columns-3">
        {press.map((item, i) => (
          <Sticker
            as="li"
            key={item.url}
            tone="paper"
            tilt={[-1, 0.8, -0.4, 1.2, -0.8][i % 5]}
            className={cn('relative mb-6 break-inside-avoid p-5 text-center', pressTint[i % pressTint.length], i % 3 === 0 && 'pt-7 pb-6')}
          >
            {i % 4 === 0 && (
              <Washi
                tone={(["lilac", "mint", "pink", "cyan"] as const)[(i / 4) % 4]}
                pattern={(["grid", "dots", "stripe", "gingham"] as const)[(i / 4) % 4]}
                className="-top-3 right-6 w-[60px] rotate-6"
              />
            )}
            <p className="m-0 text-[14px] font-black text-muted">
              {item.source}
              {item.date && <span className="tabular-nums"> · {item.date}</span>}
            </p>
            <h4 className="m-0 mt-1 text-[17px] leading-snug font-black">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-pink decoration-2 underline-offset-4 after:absolute after:inset-0 hover:decoration-ink"
              >
                {item.title}
                <ArrowUpRight className="ml-0.5 inline size-4 align-[-2px]" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </h4>
            <p className="m-0 mt-1.5 text-[15px] leading-snug text-ink-soft">{item.description}</p>
          </Sticker>
        ))}
      </ol>
    </section>
  );
}
