import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import type { Project } from '@/data/projects';
import { GithubIcon } from '@/components/ui/BrandIcons';
import { cn } from '@/lib/utils';

const pill =
  'inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-ink px-3.5 text-[15px] font-black no-underline transition-colors';

function linkLabel(url: string) {
  const host = new URL(url).hostname;
  if (host === 'github.com') return 'GitHub';
  if (host === 'apps.apple.com') return 'App Store';
  if (host === 'testflight.apple.com') return 'TestFlight beta';
  if (host === 'devpost.com') return 'Devpost';
  return 'live site';
}

export function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  // With versions, each version gets its own link and projectUrl isn't repeated
  const main = project.versions ? [] : [project.projectUrl];
  const urls = [...main, project.storeUrl, project.repoUrl].filter((url): url is string => !!url);
  return (
    <div className="flex flex-wrap gap-2">
      {project.caseStudyUrl && !compact && (
        <Link href={project.caseStudyUrl} className={cn(pill, 'bg-pink-deep text-white hover:bg-[#c2186a]')}>
          <BookOpen className="size-4" aria-hidden="true" />
          read the case study
        </Link>
      )}
      {project.productPageUrl && (
        <a href={project.productPageUrl} target="_blank" rel="noopener noreferrer" className={cn(pill, 'bg-lilac text-ink hover:bg-lemon')}>
          <ArrowUpRight className="size-4" aria-hidden="true" />
          product page
          <span className="sr-only">for {project.title} (opens in a new tab)</span>
        </a>
      )}
      {urls.map((url) => {
        const label = linkLabel(url);
        return (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer" className={cn(pill, 'bg-white text-ink hover:bg-lemon')}>
            {label === 'GitHub' ? <GithubIcon className="size-4" /> : <ArrowUpRight className="size-4" aria-hidden="true" />}
            {label}
            <span className="sr-only">for {project.title} (opens in a new tab)</span>
          </a>
        );
      })}
      {project.versions?.map((version) =>
        version.url ? (
          <a
            key={version.label}
            href={version.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(pill, 'bg-white text-ink hover:bg-lemon')}
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
            {version.label}
            <span className="sr-only">of {project.title} (opens in a new tab)</span>
          </a>
        ) : (
          <VersionSoon key={version.label} label={version.label} note={version.note ?? 'coming soon'} title={project.title} />
        )
      )}
    </div>
  );
}

// An upcoming version: not a link. Its note shows as a tooltip on hover, keyboard focus or tap.
function VersionSoon({ label, note, title }: { label: string; note: string; title: string }) {
  const id = `soon-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${label}`;
  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        aria-describedby={id}
        className={cn(pill, 'border-dashed bg-white/70 text-ink focus-visible:bg-lemon')}
      >
        <Clock className="size-4" aria-hidden="true" />
        {label}
      </button>
      <span
        role="tooltip"
        id={id}
        className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-30 w-max max-w-[220px] -translate-x-1/2 rounded-[12px] bg-ink px-3 py-1.5 text-[14px] font-bold text-white opacity-0 shadow-[0_8px_18px_-8px_rgba(43,29,63,0.6)] transition-opacity duration-150 group-focus-within:opacity-100 group-hover:opacity-100"
      >
        {note}
      </span>
    </span>
  );
}
