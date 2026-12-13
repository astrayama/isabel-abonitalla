import React from 'react';
import { FileText, Heart, Mail } from 'lucide-react';
import { links } from '@/data/profile';
import { DevpostIcon, GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import CopyEmail from './CopyEmail';
import VisitorCounter from './VisitorCounter';
import { buttonStyles } from './Buttons';
import { Deco, Sparkle, Sticker, Washi } from './Sticker';
import { PageTitle } from './PageTitle';

const elsewhere = [
  { label: 'LinkedIn', href: links.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', href: links.github, Icon: GithubIcon },
  { label: 'Devpost', href: links.devpost, Icon: DevpostIcon },
];

export default function HiPage() {
  return (
    <section id="page-hi" aria-labelledby="hi-title" className="relative scroll-mt-4 pb-14 sm:pb-20">
      <Deco shape="cloud" face className="top-0 right-4 hidden size-20 lg:block" />
      <Deco shape="mushroom" className="top-14 right-28 hidden size-11 lg:block" />
      <PageTitle id="hi-title" tone="mint" tilt={-1.5}>
        let&apos;s build something
      </PageTitle>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Sticker tone="paper" tilt={-0.5} className="relative p-6 sm:p-8">
          <Washi tone="pink" pattern="dots" className="-top-3 left-10 -rotate-3" />
          <Deco shape="heart" face className="-right-4 -bottom-5 size-12 rotate-12" />
          <Sparkle className="-top-4 -right-3 size-9 text-cyan" />
          <p className="m-0 max-w-[40ch] text-[19px] leading-[1.5] font-bold sm:text-[21px]">
            I&apos;m open to product manager and product engineer roles. If you&apos;re hiring, I&apos;d love to hear from you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={links.email} className={buttonStyles.primary}>
              <Mail className="size-5" aria-hidden="true" />
              email me
            </a>
            <a href={links.resume} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
              <FileText className="size-5" aria-hidden="true" />
              résumé <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          </div>
          <CopyEmail className="mt-4 text-[16px] text-ink-soft" />
        </Sticker>

        <div className="flex flex-col gap-6">
          <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
            {elsewhere.map(({ label, href, Icon }, i) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sticker inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-4 font-black text-ink no-underline hover:bg-lemon"
                  style={{ rotate: `${[-1.5, 1, -0.5][i]}deg` }}
                >
                  <Icon className="size-[18px]" />
                  {label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="m-0 text-[16px] leading-relaxed text-ink-soft">
            Need a website or an app built? I also take{' '}
            <a href={links.upwork} target="_blank" rel="noopener noreferrer" className="font-black text-ink underline decoration-pink">
              freelance work on Upwork
            </a>
            . My studio, readings and apps live at{' '}
            <a href={links.creativeWorks} target="_blank" rel="noopener noreferrer" className="font-black text-ink underline decoration-pink">
              Screen Sage
            </a>
            .
          </p>
          <VisitorCounter />
        </div>
      </div>

      <footer className="mt-16 flex flex-wrap items-center gap-2 text-[15px] font-bold text-muted">
        <span>built with Next.js and a lot of stickers</span>
        <Heart className="size-4 fill-pink text-pink" aria-hidden="true" />
      </footer>
    </section>
  );
}
