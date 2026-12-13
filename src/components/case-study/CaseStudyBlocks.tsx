import React, { ReactNode } from 'react';
import Image from 'next/image';
import { Sticker, Washi, type Tone } from '@/components/binder/Sticker';
import { cn } from '@/lib/utils';

// Building blocks for long-form case studies, set as an insert in the sticker binder

const stepTones: Tone[] = ['pink', 'cyan', 'lilac', 'lemon', 'mint', 'peach', 'cyan', 'lilac'];

export function CaseStudySection({
  id,
  step,
  title,
  children,
}: {
  id: string;
  // Only picks the heading sticker's colour; sections aren't numbered
  step: number;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex min-w-0 scroll-mt-6 flex-col gap-7">
      <Sticker
        as="h2"
        id={`${id}-title`}
        tone={stepTones[(step - 1) % stepTones.length]}
        tilt={step % 2 ? -1.5 : 1.5}
        puffy
        className="m-0 self-start rounded-[22px] px-5 pt-2.5 pb-3.5 text-[clamp(26px,4.4vw,40px)] leading-[1.1] font-black tracking-[-0.01em] text-balance"
      >
        {title}
      </Sticker>
      {children}
    </section>
  );
}

// Plain prose at a readable measure; no box around it
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex min-w-0 max-w-[68ch] flex-col gap-5 text-[17px] leading-[1.7] text-ink-soft sm:text-lg', className)}>
      {children}
    </div>
  );
}

export function CaseStudySubheading({ children }: { children: ReactNode }) {
  return <h3 className="m-0 pt-3 text-[21px] leading-tight font-black text-ink sm:text-[23px]">{children}</h3>;
}

// A screenshot stuck in as a photo sticker, held by washi tape
export function CaseStudyFigure({
  src,
  alt,
  caption,
  preload = false,
  tilt = 0,
}: {
  src: string;
  alt: string;
  caption: string;
  preload?: boolean;
  tilt?: number;
}) {
  return (
    <figure className="m-0 flex flex-col gap-3">
      <Sticker tone="paper" tilt={tilt} className="relative p-2 sm:p-3">
        <Washi tone="lemon" className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
        <a href={src} target="_blank" rel="noopener noreferrer" className="block" aria-label={`${alt} (opens full size)`}>
          <Image
            src={src}
            alt={alt}
            width={2400}
            height={1500}
            sizes="(min-width: 1100px) 960px, 100vw"
            preload={preload}
            className="block h-auto w-full rounded-[10px]"
          />
        </a>
      </Sticker>
      <figcaption className="max-w-[68ch] px-1 text-[15px] leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

export function CaseStudyTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <>
      {/* Phones: each row becomes a stacked list so no column is cut off */}
      <ul aria-label={caption} className="m-0 flex list-none flex-col gap-0 rounded-[16px] border-2 border-[#ead6e3] bg-white p-0 sm:hidden">
        {rows.map((row, i) => (
          <li key={i} className="border-t-2 border-[#f3e4ee] px-4 py-3.5 first:border-t-0">
            <p className="m-0 text-[16px] font-black text-ink">{row[0]}</p>
            <dl className="m-0 mt-1.5 flex flex-col gap-1.5">
              {row.slice(1).map((cell, j) => (
                <div key={j}>
                  <dt className="text-[13px] font-black text-muted">{headers[j + 1]}</dt>
                  <dd className="m-0 text-[15px] leading-relaxed text-ink-soft">{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden w-full max-w-full min-w-0 overflow-x-auto rounded-[16px] border-2 border-[#ead6e3] bg-white sm:block" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full min-w-[560px] border-collapse text-left text-[15px] leading-relaxed">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-lilac-wash">
            <tr>
              {headers.map((header) => (
                <th key={header} scope="col" className="px-4 py-3 text-[14px] font-black text-ink">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t-2 border-[#f3e4ee] align-top">
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="px-4 py-3 font-black text-ink">
                      {cell}
                    </th>
                  ) : (
                    <td key={j} className="px-4 py-3 text-ink-soft">
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function FactList({ facts, className }: { facts: [label: string, value: ReactNode][]; className?: string }) {
  return (
    <dl className={cn('m-0', className)}>
      {facts.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-1 border-b-2 border-dashed border-[#f0d9e6] py-3 last:border-b-0 sm:flex-row sm:gap-4">
          <dt className="flex-none text-[14px] font-black text-muted sm:w-24 sm:pt-0.5">{label}</dt>
          <dd className="m-0 text-[15px] font-bold text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span aria-hidden="true" className="sticker block size-5 flex-none rounded-full" style={{ backgroundColor: color }} />
      <span className="text-ink">{label}</span>
      <span className="text-[13px] font-bold text-muted tabular-nums">{color}</span>
    </span>
  );
}
