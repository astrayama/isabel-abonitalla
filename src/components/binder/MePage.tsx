import React from 'react';
import { FileText, Mail } from 'lucide-react';
import { links, profile } from '@/data/profile';
import { OPEN_TO_WORK } from '@/config/site';
import { LinkedinIcon } from '@/components/ui/BrandIcons';
import IntroAvatar from './IntroAvatar';
import CopyEmail from './CopyEmail';
import PeelPhoto from './PeelPhoto';
import { buttonStyles } from './Buttons';
import { Deco, Sparkle, StarSticker, Sticker, Washi } from './Sticker';
import { PageTitle } from './PageTitle';

export default function MePage() {
  return (
    <section id="page-me" aria-labelledby="name" className="scroll-mt-4 pt-6 sm:pt-9">
      {/* Hero: name stickers and the facts on the left, the avatar in its own column on the right */}
      <div className="grid grid-cols-[minmax(0,1fr)_112px] items-start gap-x-3 sm:grid-cols-[minmax(0,1fr)_220px] xl:grid-cols-[minmax(0,1fr)_280px] xl:gap-x-10">
        <div className="col-span-2 min-w-0 xl:col-span-1">
          <h1 id="name" className="m-0 flex flex-col items-start gap-3 font-hand font-normal sm:gap-4">
            <Sticker as="span" tone="pink" tilt={-3} puffy className="rounded-[26px] px-5 pt-2 pb-3.5 text-[clamp(48px,10vw,104px)] leading-[1.05]">
              Isabel
            </Sticker>
            <Sticker as="span" tone="cyan" tilt={2} puffy className="ml-3 rounded-[26px] px-5 pt-2 pb-3.5 text-[clamp(44px,9vw,96px)] leading-[1.05] sm:ml-10">
              Abonitalla
            </Sticker>
          </h1>
        </div>

        <div className="relative col-start-1 row-start-2 mt-7 flex flex-col items-start gap-4 sm:mt-7 lg:gap-3">
          <Sticker tone="lemon" tilt={1.5} className="max-w-[24ch] px-4 py-3 text-[19px] leading-[1.25] font-black sm:text-[26px]">
            {profile.role}
          </Sticker>
          {OPEN_TO_WORK && (
            <Sticker tone="mint" className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[15px] font-black sm:text-base">
              <span aria-hidden="true" className="block size-2.5 flex-none rounded-full bg-[#0f8a59]" />
              {profile.status}
            </Sticker>
          )}
          <Sticker tone="paper" tilt={-1} className="px-4 py-2.5">
            <span className="block text-[16px] font-black sm:text-lg">{profile.degree}</span>
            <span className="block text-[15px] font-bold text-muted">{profile.school}</span>
          </Sticker>
        </div>

        <div className="relative col-start-2 row-span-2 row-start-2 mt-4 h-[230px] sm:h-[400px] xl:row-start-1 xl:mt-0 xl:h-[540px]">
          <IntroAvatar className="die-cut absolute inset-0" />
          <StarSticker className="bottom-2 -left-1 size-7 text-lemon sm:top-0 sm:bottom-auto sm:left-0 sm:size-11" />
          <Sparkle className="top-[38%] -right-1 size-5 text-pink sm:size-8" />
        </div>
      </div>

      <div className="relative mt-8 flex flex-col gap-4 sm:mt-7">
        <Deco shape="cloud" face className="top-0 right-[30%] hidden size-20 xl:block" />
        <Deco shape="naruto" className="top-16 right-[22%] hidden size-11 xl:block" />
        <Deco shape="moon" className="-top-4 right-[17%] hidden size-12 rotate-12 xl:block" />
        <div className="flex flex-wrap gap-3">
          <a id="hero-email" href={links.email} className={buttonStyles.primary}>
            <Mail className="size-5" aria-hidden="true" />
            email me
          </a>
          <a href={links.resume} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
            <FileText className="size-5" aria-hidden="true" />
            résumé <span className="sr-only">(PDF, opens in a new tab)</span>
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
            <LinkedinIcon className="size-[18px]" />
            LinkedIn <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <CopyEmail className="text-[15px] text-ink-soft" />
      </div>

      {/* About: a taped note beside the peelable photo */}
      <div className="mt-16 grid items-start gap-10 sm:mt-20 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14">
        <div>
          <PageTitle id="about-title" tone="lilac" tilt={-1.5}>
            hi, nice to meet you
          </PageTitle>
          <Sticker tone="paper" tilt={-0.5} className="relative mt-7 max-w-[64ch] px-5 py-6 sm:px-8 sm:py-7">
            <Washi tone="pink" pattern="gingham" className="-top-3 left-8 -rotate-6" />
            <Washi tone="cyan" pattern="dots" className="-top-2 right-8 rotate-[8deg]" />
            <Deco shape="mushroom" face className="-right-4 -bottom-6 size-12 -rotate-6" />
            <p className="m-0 text-[17px] leading-[1.7] text-ink-soft sm:text-lg">
              I&apos;m a software engineer turned product manager with a founder&apos;s instinct. I&apos;ve interned as a
              software engineer at Microsoft and as a product manager at Roblox, coached 1,000+ hackers at Major League
              Hacking, and shipped my own apps to the App Store and the web.
            </p>
            <p className="m-0 mt-4 text-[17px] leading-[1.7] text-ink-soft sm:text-lg">
              I just finished a BS in Cloud Computing &amp; Solutions at Purdue and I&apos;m looking for PM or product
              engineer roles, where I can write the spec and help build it too.
            </p>
          </Sticker>
        </div>
        <div className="flex justify-center lg:pt-6">
          <PeelPhoto />
        </div>
      </div>
    </section>
  );
}
