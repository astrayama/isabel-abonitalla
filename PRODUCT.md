# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: hiring managers and recruiters for product roles.** They are filling product manager roles first and product engineer roles second, at entry or associate level. They usually arrive from a résumé, LinkedIn or an application link, often on a phone inside LinkedIn's in-app browser. In a short first visit they need to know who Isabel is, which role she wants, what she has shipped, and how to reach her.
- **Secondary: freelance clients** hiring Isabel for contract work.
- **Secondary: the hackathon community.** These are organizers, MLH staff and student-community contacts who know her from coaching, talks and organizing.

Hiring visitors come first whenever the audiences compete. Screen Sage (screenseiji.com) is the home for her tarot readings, apps and client-website business. This site links to it but doesn't sell those services.

## Product Purpose

This is Isabel Abonitalla's personal portfolio. Its job is to win interviews for product manager roles, with product engineer roles as the second target. Success means a hiring visitor leaves knowing her full name, her target role, two or three pieces of shipped evidence, and how to contact her, and then contacts her or opens her résumé.

## Positioning

**A builder PM.** She is a product manager who can design, build and ship a product on her own. That claim rests on:

- engineering internships: Microsoft (Software Engineer Intern, 2022) and Oden Technologies;
- a product management internship at Roblox (2021);
- three organizations founded: HackGuild, Hunter College GDSC and Craving;
- products built end to end alone: Screen Sage, Arcana, Carta Luna and others.

A neighbouring candidate could not truthfully copy this combination of shipped solo products, PM and engineering internships, and community leadership.

## Operating Context

- **How visitors judge her:** in seconds, from a résumé, LinkedIn or an application link. Many visit on a phone, often in an in-app browser where `mailto:` links may not open a mail client.
- **Related materials:** a résumé PDF (`public/resume.pdf`), LinkedIn, GitHub (`astrayama`), Devpost and Screen Sage (screenseiji.com).
- **Hosting:** the site is deployed on Vercel, with Vercel Analytics, Speed Insights and Vercel KV for the visitor counter.

## Capabilities and Constraints

- **Stack:** Next.js 16 (App Router; read `node_modules/next/dist/docs/` before writing code, per AGENTS.md), React, Tailwind CSS 4 and Vercel.
- **Pages:**
  - a single-page home with these sections: hero, about, skills, projects, experience, press, achievements, contact;
  - one case study, `/projects/screen-sage`.
- **Content:** it lives in typed data files under `src/data/`: `profile.ts`, `projects.ts`, `experiences.ts`, `skills.ts`, `achievements.ts`, `news.ts` and `funFacts.ts`.
- **Degree, confirmed wording:** BS in Cloud Computing & Solutions, Purdue, graduated Nov 2026. Use this one label everywhere, including the page title and social share text. Do not use "CS grad" or "CS Undergrad".
- **Current status (confirmed 2026-12-12):** new grad, not currently employed, open to PM and product engineer roles. Never imply a current employer or title.
- **Kept as-is (confirmed):** all achievements, all press items, and the visitor counter.
- **Undecided:**
  - which role she did on each featured project, and its measurable outcome;
  - what she did at Microsoft and Roblox beyond the current one- and two-line bullets;
  - availability, location and work arrangement.

  Ask Isabel before writing any of these.

## Brand Commitments

- **Name:** use her full name, Isabel Abonitalla, in visible text. "Isa" is her personal short name.
- **Visual direction:** a redesign is in progress. Moving away from the "isaOS" retro kawaii desktop theme is confirmed. She wants a similar creative, playful theme, with directions explored before any is chosen. The new direction must make hiring evidence readable first.
- **Assets to keep available:**
  - her anime avatar, including the waving intro video `public/images/isabel-intro-poster.webp` and the files in `public/videos/`;
  - her photo, `public/images/isa.png`;
  - company logos in `public/images/companies/`;
  - project images in `public/images/projects/`;
  - Screen Sage case-study images in `public/images/case-studies/screen-sage/`.
- **Voice:** warm, casual and lowercase-friendly, as in "let's build♥".

## Evidence on Hand

- **Experience:** 15 roles in `src/data/experiences.ts`. These include Microsoft (SWE intern, 2022), Roblox (PM intern, 2021), Oden Technologies (SWE intern), MLH (hackathon coach), Craving (founder), Fiera Capital (operations and IT intern) and teaching roles at Hunter College and CUNY.
- **Projects:** 6 featured projects and 18 archived ones in `src/data/projects.ts`. The featured ones are Lumenwright, Screen Sage, Carta Luna, Arcana, Pantheon and Anicca.
- **Case study:** `/projects/screen-sage`.
- **Achievements** (`src/data/achievements.ts`):
  - 18× hackathon winner, including MIT Grand Hack 2023 (Patient Safety Challenge);
  - MLH Top 50 of 135,000+;
  - 1,000+ hackers coached;
  - 3.92 GPA;
  - $25K+ in sponsorship raised;
  - 400 hours and $20K a year saved at Fiera Capital;
  - 4 MLH Hackcon talks (2021–2024);
  - 20+ workshops taught;
  - 3 organizations founded;
  - a novel bacteriophage discovered in research.
- **Press:** 14 items in `src/data/news.ts`, from 2019 to 2023.
- **Anicca (confirmed 2026-12-12):** Isabel designed, built and shipped it solo.
  - It is an iPhone mood and energy journal that maps check-ins to seven chakras.
  - It is live on the App Store as "Anicca - Chakra Tracker" (v1.0 on 9 Nov 2026, v1.0.1 on 10 Nov 2026).
  - It is free, with an Anicca Pro subscription.
  - There are no ratings yet; don't claim any users, revenue or reviews.
  - Links: https://www.screenseiji.com/apps/anicca and https://apps.apple.com/us/app/anicca-chakra-tracker/id6832098125
- **Microsoft and Roblox:** keep the existing bullets only. Isabel confirmed there are no outcomes she can truthfully add.
- **Missing, do not invent:**
  - testimonials or references;
  - project metrics such as users, revenue or outcomes;
  - a visible email address on the page (the email exists only as `mailto:isabelabonitalla@gmail.com` in `profile.ts`).
- **Accessibility claim:** removed. "Accessibility advocate" has been dropped from her positioning because no project, role or talk on the site supports it. Her MLH talk titles and descriptions don't mention accessibility, and the transcripts couldn't be checked. Restore the claim only if Isabel confirms a talk or project that covers it.

## Product Principles

1. **Evidence before delight.** Personality frames her shipped work; it never hides or delays it. Within the first screen a hiring visitor can name her role and how to reach her.
2. **Say it plainly, then play.** Role, skills, dates and outcomes are always readable as plain text. Playful metaphors are optional layers on top.
3. **One truth everywhere.** Degree, role and stats read the same in every section, in the metadata and on the résumé. Each stat is stated once, in its strongest place.
4. **Never fabricate.** Claims, numbers, outcomes and testimonials come from Isabel. Unknowns stay out rather than being estimated.
5. **Contact always works.** There is always a path that works without a mail client, and it is reachable from every page, including the end of the case study.

## Accessibility & Inclusion

- Aim for WCAG 2.2 AA:
  - text contrast of at least 4.5:1;
  - visible focus;
  - full keyboard operation.
- Respect `prefers-reduced-motion` fully. Typewriters, tickers and loops become static, and nothing moves on its own without a pause control.
- Screen readers get complete text, never animated fragments.
