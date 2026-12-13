'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Category, Project } from '@/data/projects';
import { Sticker, type Tone } from './Sticker';
import { cn } from '@/lib/utils';

const tones: Tone[] = ['paper', 'lilac', 'paper', 'mint', 'paper', 'peach', 'paper', 'cyan'];
const tilts = [-1.5, 1, -0.5, 1.5, -1, 0.5];

// Every other project as a smaller sticker, filterable by kind
export default function MoreProjects({ projects }: { projects: Project[] }) {
  const categories = Array.from(new Set(projects.flatMap((p) => p.categories).filter((c) => c !== 'Featured'))) as Category[];
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {(['All', ...categories] as const).map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={cn(
              'min-h-10 rounded-full border-2 border-ink px-3.5 text-[15px] font-black transition-colors',
              filter === category ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-lemon'
            )}
          >
            {category === 'All' ? 'all' : category}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="m-0 mt-3 text-[15px] font-bold text-muted">
        {shown.length} {shown.length === 1 ? 'project' : 'projects'}
      </p>
      <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, i) => (
          <Sticker key={project.title} as="li" tone={tones[i % tones.length]} tilt={tilts[i % tilts.length]} className="relative flex gap-3.5 p-3.5">
            <Image
              src={project.imageUrl}
              alt=""
              width={88}
              height={88}
              sizes="88px"
              className="size-[72px] flex-none rounded-[12px] bg-white object-cover"
            />
            <div className="min-w-0 flex-1">
              <h4 className="m-0 text-[17px] leading-tight font-black">
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inherit no-underline after:absolute after:inset-0 after:rounded-[18px] hover:underline"
                >
                  {project.title}
                  <ArrowUpRight className="ml-0.5 inline size-4 align-[-2px]" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h4>
              <p className="m-0 mt-1 text-[15px] leading-snug">{project.description}</p>
            </div>
          </Sticker>
        ))}
      </ul>
    </div>
  );
}
