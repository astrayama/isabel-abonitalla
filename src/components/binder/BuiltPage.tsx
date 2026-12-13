import React from 'react';
import Image from 'next/image';
import { projects, type Project } from '@/data/projects';
import { highlightedSkills, skillFolders } from '@/data/skills';
import { ProjectLinks } from './ProjectLinks';
import MoreProjects from './MoreProjects';
import { Deco, Sparkle, Sticker, Washi } from './Sticker';
import { PageTitle } from './PageTitle';
import { cn } from '@/lib/utils';

const featured = projects
  .filter((p) => p.featuredOrder !== undefined)
  .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
const rest = projects.filter((p) => p.featuredOrder === undefined);

// Layout rhythm for the six featured stickers: one wide lead, then pairs of differing heights
const layout = [
  { span: 'md:col-span-2', tilt: -1, image: 'md:aspect-[2/1]', tape: 'lemon' as const, pattern: 'stripe' as const },
  { span: '', tilt: 1.2, image: 'aspect-[4/3]', tape: 'pink' as const, pattern: 'dots' as const },
  { span: '', tilt: -0.8, image: 'aspect-[4/3]', tape: null, pattern: 'stripe' as const },
  { span: '', tilt: 0.8, image: 'aspect-[4/3]', tape: 'cyan' as const, pattern: 'gingham' as const },
  { span: '', tilt: -1.2, image: 'aspect-[4/3]', tape: null, pattern: 'stripe' as const },
  { span: 'md:col-span-2', tilt: 0.6, image: 'md:aspect-[2.4/1]', tape: 'mint' as const, pattern: 'scallop' as const },
];

function FeaturedSticker({ project, index }: { project: Project; index: number }) {
  const look = layout[index % layout.length];
  const wide = look.span !== '';
  return (
    <Sticker as="li" tone="paper" tilt={look.tilt} className={cn('relative flex list-none flex-col gap-4 p-3 sm:p-4', look.span, wide && 'md:flex-row md:gap-6')}>
      {look.tape && <Washi tone={look.tape} pattern={look.pattern} className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />}
      <div className={cn('relative aspect-[4/3] w-full flex-none overflow-hidden rounded-[12px] bg-lilac-wash', look.image, wide && 'md:w-[55%]')}>
        <Image
          src={project.imageUrl}
          alt={`${project.title} screenshot`}
          fill
          sizes={wide ? '(min-width: 768px) 560px, 100vw' : '(min-width: 768px) 460px, 100vw'}
          className={project.previewFit === 'contain' ? 'object-contain' : 'object-cover'}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 px-1 pb-1">
        <h3 className="m-0 text-[24px] leading-tight font-black sm:text-[28px]">{project.title}</h3>
        <p className="m-0 text-[16px] leading-[1.55] text-ink-soft sm:text-[17px]">{project.description}</p>
        {(project.role || project.result) && (
          <dl className="m-0 flex flex-col gap-2">
            {project.role && (
              <div className="flex flex-wrap items-baseline gap-x-2">
                <dt className="text-[14px] font-black text-muted">my part</dt>
                <dd className="m-0 text-[16px] font-bold">{project.role}</dd>
              </div>
            )}
            {project.result && (
              <div>
                <dt className="sr-only">result</dt>
                <dd className="m-0">
                  <Sticker as="span" tone="mint" className="inline-block rounded-[16px] px-4 py-2 text-[15px] leading-snug font-black">
                    {project.result}
                  </Sticker>
                </dd>
              </div>
            )}
          </dl>
        )}
        {project.stack.length > 0 && (
          <p className="m-0 text-[14px] font-bold text-muted">
            <span className="sr-only">Built with: </span>
            {project.stack.join(' · ')}
          </p>
        )}
        <div className="mt-auto pt-1">
          <ProjectLinks project={project} />
        </div>
      </div>
    </Sticker>
  );
}

const folderTone = { lilac: 'lilac', pink: 'pink', cyan: 'cyan', lemon: 'lemon', mint: 'mint', peach: 'peach' } as const;

export default function BuiltPage() {
  return (
    <section id="page-built" aria-labelledby="built-title" className="relative scroll-mt-4">
      <PageTitle id="built-title" tone="lilac" tilt={1.5} aside="things I designed and built, most of them start to finish on my own.">
        what I&apos;ve built
      </PageTitle>
      <Sparkle className="top-0 right-2 size-8 text-lemon" />

      <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-2 md:gap-x-8 md:gap-y-10">
        {featured.map((project, i) => (
          <FeaturedSticker key={project.title} project={project} index={i} />
        ))}
      </ul>

      <h3 className="relative m-0 mt-16 w-fit text-[22px] font-black sm:text-2xl">
        more projects
        <Deco shape="moon" className="top-1/2 -right-12 size-10 -translate-y-1/2 -rotate-12" />
      </h3>
      <p className="m-0 mt-1 mb-5 max-w-[60ch] text-[16px] text-muted">Hackathon builds and experiments, most of them on Devpost.</p>
      <MoreProjects projects={rest} />

      <h3 className="relative m-0 mt-16 w-fit text-[22px] font-black sm:text-2xl">
        my sticker stash
        <Deco shape="flower" className="top-1/2 -right-12 size-9 -translate-y-1/2 rotate-12" />
      </h3>
      <p className="m-0 mt-1 max-w-[60ch] text-[16px] text-muted">The languages, tools and product skills I work with.</p>
      <div className="mt-7 grid gap-x-8 gap-y-9 md:grid-cols-2 xl:grid-cols-3">
        {skillFolders.map((folder) => (
          <div key={folder.id}>
            <h4 className="m-0 text-[17px] font-black">{folder.label}</h4>
            <ul className="m-0 mt-3 flex list-none flex-wrap gap-2.5 p-0">
              {folder.skills.map((skill, i) => (
                <Sticker
                  key={skill}
                  as="li"
                  tone={highlightedSkills.has(skill) ? folderTone[folder.tint] : 'paper'}
                  tilt={i % 2 ? 1 : -1}
                  className="rounded-full px-3 py-1 text-[15px] font-black"
                >
                  {skill}
                </Sticker>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
