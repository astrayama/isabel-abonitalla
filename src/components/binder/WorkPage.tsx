import React from 'react';
import { MapPin } from 'lucide-react';
import { experiences, type Experience } from '@/data/experiences';
import CompanyLogo from './CompanyLogo';
import { Deco, Sticker, Washi, type Tone } from './Sticker';
import { PageTitle } from './PageTitle';
import { cn } from '@/lib/utils';

const monthIndex: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};
const toNumber = (date: string) => {
  if (date === 'Present') return 99999;
  const [month, year] = date.split(' ');
  return Number(year) * 12 + (monthIndex[month] ?? 0);
};
const newestFirst = (a: Experience, b: Experience) =>
  toNumber(b.endDate) - toNumber(a.endDate) || toNumber(b.startDate) - toNumber(a.startDate);

const tagLabel: Record<Experience['tag'], string> = {
  school: 'school',
  internship: 'internship',
  work: 'work',
  founder: 'founder',
  community: 'community',
  teaching: 'teaching',
};
const tagTone: Record<Experience['tag'], Tone> = {
  school: 'lilac',
  internship: 'pink',
  work: 'cyan',
  founder: 'lemon',
  community: 'mint',
  teaching: 'peach',
};

// A gentle, repeating variety of tilts so the sheet reads hand-placed without any card leaning far
const tilts = [-1.2, 0.9, -0.6, 1.3, -1, 0.5];
const labelTilts = [-3, 2, -2, 3, -1.5, 2.5];

const yearsOf = (exp: Experience) => {
  const start = exp.startDate.split(' ').pop();
  const end = exp.endDate === 'Present' ? 'now' : exp.endDate.split(' ').pop();
  return start === end ? start : `${start}–${end}`;
};

// Each role is a white card held by a coloured name label stuck across its top edge
function RoleSticker({ exp, index, compact = false }: { exp: Experience; index: number; compact?: boolean }) {
  const dates = exp.startDate === exp.endDate ? exp.startDate : `${exp.startDate} – ${exp.endDate}`;
  return (
    <li className={cn('relative flex list-none flex-col items-start', !compact && index % 2 === 1 && 'lg:mt-12')}>
      <Sticker
        as="h3"
        tone={tagTone[exp.tag]}
        tilt={labelTilts[index % labelTilts.length]}
        puffy
        className="relative z-10 m-0 -mb-5 ml-4 max-w-[calc(100%-2rem)] rounded-[20px] px-4 pt-1.5 pb-2.5 text-[17px] leading-tight font-black sm:text-lg"
      >
        {exp.company}
        <span className="font-bold"> · {yearsOf(exp)}</span>
      </Sticker>
      <Sticker tone="paper" tilt={tilts[index % tilts.length]} className={cn('relative w-full', compact ? 'p-4 pt-8' : 'p-5 pt-9 sm:p-6 sm:pt-10')}>
        {index % 3 === 2 && (
          <Washi tone={index % 2 ? 'lilac' : 'lemon'} pattern={(['dots', 'gingham', 'scallop'] as const)[index % 3]} className="-top-3 right-8 w-[64px] rotate-[7deg]" />
        )}
        <div className="flex items-start gap-3.5">
          <CompanyLogo exp={exp} />
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[17px] leading-snug font-black text-ink">{exp.role}</p>
            <p className="m-0 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-bold text-muted">
              <span className="whitespace-nowrap tabular-nums">{dates}</span>
              {exp.location && (
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {exp.location}
                </span>
              )}
              <span className="rounded-full border border-current px-2 leading-[1.4] whitespace-nowrap">{tagLabel[exp.tag]}</span>
              {exp.note && <span className="whitespace-nowrap">{exp.note}</span>}
            </p>
          </div>
        </div>
        {exp.bullets.length > 0 && (
          <ul className="m-0 mt-3.5 flex list-none flex-col gap-2 p-0 text-[16px] leading-[1.55] text-ink-soft">
            {exp.bullets.map((bullet) => (
              <li key={bullet} className="relative pl-5">
                <span aria-hidden="true" className="absolute top-[0.62em] left-1 block size-2 rounded-full bg-pink" />
                {bullet}
              </li>
            ))}
          </ul>
        )}
      </Sticker>
    </li>
  );
}

export default function WorkPage() {
  const sorted = [...experiences].sort(newestFirst);
  const jobs = sorted.filter((exp) => ['school', 'internship', 'work', 'founder'].includes(exp.tag));
  const community = sorted.filter((exp) => ['community', 'teaching'].includes(exp.tag));

  return (
    <section id="page-work" aria-labelledby="work-title" className="relative scroll-mt-4">
      <Deco shape="cloud" face className="top-0 right-4 hidden size-20 xl:block" />
      <PageTitle id="work-title" tone="cyan" tilt={-1.5} aside="newest first. school, internships and the companies I started.">
        where I&apos;ve worked
      </PageTitle>
      <ul className="m-0 mt-9 grid list-none items-start gap-7 p-0 lg:grid-cols-2 lg:gap-x-9 lg:gap-y-4">
        {jobs.map((exp, i) => (
          <RoleSticker key={`${exp.company}-${exp.startDate}`} exp={exp} index={i} />
        ))}
      </ul>

      <h3 className="relative m-0 mt-14 w-fit text-[22px] font-black sm:text-2xl">
        community &amp; teaching
        <Deco shape="naruto" className="top-1/2 -right-12 size-9 -translate-y-1/2" />
      </h3>
      <p className="m-0 mt-1 max-w-[60ch] text-[16px] text-muted">The hackathons, clubs and classrooms I&apos;ve helped run.</p>
      <ul className="m-0 mt-6 grid list-none items-start gap-6 p-0 md:grid-cols-2 xl:grid-cols-3">
        {community.map((exp, i) => (
          <RoleSticker key={`${exp.company}-${exp.startDate}`} exp={exp} index={i + 1} compact />
        ))}
      </ul>
    </section>
  );
}
