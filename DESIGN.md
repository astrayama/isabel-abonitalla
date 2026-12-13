---
name: Isabel Abonitalla Portfolio
description: A kawaii sticker binder where every hiring fact is a sticker with plain words on it.
colors:
  ink: "#2b1d3f"
  ink-soft: "#4a3a5f"
  muted: "#5c4a72"
  desk: "#ffe4f0"
  paper: "#fffdfe"
  paper-dot: "#f3dcea"
  pink: "#ff4fa3"
  pink-deep: "#d81f78"
  pink-press: "#c2186a"
  pink-wash: "#ffe3f0"
  cyan: "#38c6ee"
  cyan-wash: "#dcf5fd"
  lemon: "#fff07a"
  lilac: "#c7a6ff"
  lilac-wash: "#efe6ff"
  mint: "#b9f2dc"
  peach: "#ffc9a8"
  cut-white: "#ffffff"
typography:
  display:
    fontFamily: "Coming Soon, Zen Maru Gothic, cursive"
    fontSize: "clamp(48px, 10vw, 104px)"
    fontWeight: 400
    lineHeight: 1.05
  headline:
    fontFamily: "Short Stack, Zen Maru Gothic, system-ui, sans-serif"
    fontSize: "clamp(28px, 6vw, 44px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  stat:
    fontFamily: "Zen Maru Gothic, Hiragino Maru Gothic ProN, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  title:
    fontFamily: "Short Stack, Zen Maru Gothic, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Zen Maru Gothic, Hiragino Maru Gothic ProN, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.7
  label:
    fontFamily: "Zen Maru Gothic, Hiragino Maru Gothic ProN, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 900
    lineHeight: 1.3
  hand-note:
    fontFamily: "Coming Soon, Zen Maru Gothic, cursive"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.375
rounded:
  photo-inner: "10px"
  image: "12px"
  tab: "14px"
  panel: "16px"
  sticker: "18px"
  title: "22px"
  name: "26px"
  binder: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "28px"
  xl: "40px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.pink-deep}"
    textColor: "{colors.cut-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.pink-press}"
  button-secondary:
    backgroundColor: "{colors.cut-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.lemon}"
  chip-filter:
    backgroundColor: "{colors.cut-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  chip-filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cut-white}"
  sticker-paper:
    backgroundColor: "{colors.cut-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticker}"
    padding: "20px"
  sticker-pink:
    backgroundColor: "{colors.pink-deep}"
    textColor: "{colors.cut-white}"
    rounded: "{rounded.sticker}"
  page-title-sticker:
    typography: "{typography.headline}"
    rounded: "{rounded.title}"
    padding: "10px 20px 14px"
  index-tab:
    typography: "{typography.label}"
    rounded: "{rounded.tab}"
    width: "44px"
    height: "68px"
---

# Design System: Isabel Abonitalla Portfolio

## Overview

**Creative North Star: "The Sticker Binder"**

The portfolio is Isabel's own kawaii sticker binder. One long sheet of dotted white binder paper lies on a blush desk; ring holes run down its left edge and coloured index tabs (me · work · built · wins · hi!) are pinned to its right edge. Every fact a recruiter should keep is a sticker with plain words on it: her name, her role, each job, each project, each number. Decoration (washi tape, sparkles, a star) holds things down and fills corners; it never carries information.

Play frames the evidence and never hides it. Stickers tilt by a degree or two so the sheet reads hand-placed, but the words on them stay level enough to scan in thirty seconds on a phone. Colour comes from five purikura sticker tones (hot pink, cyan, lemon, lilac, mint, with peach as a sixth) on white paper, and all text is a deep plum ink. The world rejects both the generic white PM portfolio and the costume-first "isaOS" desktop it replaces, which hid her evidence behind windows.

The one signature interaction is the peel: her photo sticker has a lifted corner, and peeling it back reveals a fun fact written on the backing paper.

**Key Characteristics:**
- Dotted binder paper over a dotted blush desk; ring holes left, index tabs right.
- Every piece of content is a sticker with a white die-cut edge and a soft lifted shadow.
- Puffy stickers (glossy top, pressed rim) for names and page titles; flat stickers for content.
- Small clamped tilts (never past 3°) on stickers; washi tape strips at freer angles.
- Rounded Japanese gothic in black weight for claims; a handwritten face for the name and notes.
- Plum ink on every light tone; white only on deep pink.

## Colors

A purikura sticker sheet: saturated candy tones on near-white paper, all text in one plum ink.

### Primary
- **Hot Pink** (#ff4fa3): the world's lead colour as decoration only: bullet dots, link underlines, sparkles, the heart, tape tints. Never a text background for white text.
- **Deep Pink** (#d81f78): the action and emphasis tone. Primary buttons, the "pink" sticker tone, the "me" tab, the case-study link pill, numbered markers in the case study. Carries white text (4.79:1).
- **Pressed Pink** (#c2186a): hover state of every deep-pink control.

### Secondary
- **Cyan** (#38c6ee), **Lemon** (#fff07a), **Lilac** (#c7a6ff), **Mint** (#b9f2dc), **Peach** (#ffc9a8): sticker tones for name, page titles, role labels, achievement stickers, skill chips and index tabs. Lemon doubles as the hover fill for every white control and as the text selection colour.
- **Washes** (pink #ffe3f0, cyan #dcf5fd, lilac #efe6ff): pale tints for alternating press clippings, image wells and the case-study table header.

### Neutral
- **Ink** (#2b1d3f): all text on paper and on every light sticker tone; button borders; focus ring; the active filter chip fill.
- **Soft Ink** (#4a3a5f): long-form prose and supporting copy on paper.
- **Muted Plum** (#5c4a72): metadata on white or washes only (dates, sources, captions, `dt` labels, hand notes beside titles).
- **Paper** (#fffdfe) with **Paper Dot** (#f3dcea): the binder sheet, a 22px dot grid.
- **Desk** (#ffe4f0): the page background behind the binder, a 30px white dot grid.
- **Cut White** (#ffffff): the die-cut edge of every sticker and the paper sticker fill.

### Named Rules
**The White-On-Deep Rule.** White text sits only on Deep Pink (#d81f78, 4.79:1) or Pressed Pink. Never on Hot Pink (#ff4fa3, 3.04:1). The "pink" sticker tone is Deep Pink for exactly this reason.

**The One Ink Rule.** Every light tone (cyan, lemon, lilac, mint, peach, washes, paper) carries Ink #2b1d3f (7.6:1 on lilac and cyan, 12:1 and up on the rest). On Lilac use Ink, never Muted Plum (3.86:1 fails); Muted Plum belongs on white and wash surfaces only.

## Typography

**Display Font:** Coming Soon (fallback Zen Maru Gothic, cursive), a wide, loose felt-tip handwriting used for her name and for small handwritten asides. Chosen by Isabel (2026-12-13) over Hachi Maru Pop: wide handwriting without the round, bubbly shapes.
**Heading Font:** Short Stack (single weight 400), a chunky upright marker hand for every h2–h4: page titles, section titles, card titles and role labels. A global unlayered rule forces weight 400 on headings and their children so the browser never synthesizes a bold.
**Body Font:** Zen Maru Gothic (fallback Hiragino Maru Gothic ProN, system-ui), loaded at 500, 700 and 900; the black weight carries emphasis in body copy, stats, buttons and labels.

### Hierarchy
- **Display** (Coming Soon 400, clamp(48px, 10vw, 104px), line-height 1.05): her first name on a puffy sticker; the surname sticker steps down to clamp(44px, 9vw, 96px). Case-study hero uses the same treatment at clamp(44px, 8.5vw, 92px) and clamp(40px, 7.5vw, 80px).
- **Headline** (Short Stack 400, clamp(28px, 6vw, 44px), 1.05, -0.01em): page titles on puffy label stickers. Case-study section titles step to clamp(26px, 4.4vw, 40px), 1.1, balanced.
- **Stat** (900, 30px phone / 34px desktop, 1, tabular): achievement values.
- **Title** (Short Stack 400, 24–28px for featured projects; 22–24px for in-page subheads like "more projects"; 17–18px for role labels and card titles).
- **Body** (500, 17px phone / 18px desktop, line-height 1.7, Soft Ink): about note and case-study prose. Card copy runs 15–16px at 1.55.
- **Label** (900, 14–15px): buttons, chips, metadata, `dt` labels, tabs (15–16px, 0.04em).
- **Hand Note** (Coming Soon 400, 19px, snug, Soft Ink; the fun fact runs 17px and the photo caption 20px): the aside beside a page title and the photo caption.

### Named Rules
**The Plain Claim Rule.** Facts (role, degree, dates, numbers, outcomes) are set in Zen Maru Gothic. Coming Soon is for her name and for asides only, and Short Stack for headings; never set a fact a recruiter must read in the hand face.

**The 68ch Rule.** Long-form prose holds a measure of about 68ch (case-study prose and captions at 68ch, the about note at 64ch); section intros run 46–60ch.

## Layout

One centred binder (max 1240px) with 6px side margin on phones and 24px from 640px up. Inside, a 22px ring-hole gutter (52px from 640px) on the left and a 44px tab rail (56px) on the right; content padding 12–56px. The case study sets its column at max 980px inside the same binder.

Pages stack vertically, separated by a dashed perforation (3px, 56px margin on phones, 80px from 640px). Each page opens with its title sticker; content starts 36–40px below. Grids are deliberately uneven: the featured projects run one wide lead, then pairs, then a wide close; achievements mix pill, rectangle and leaf cuts with 2-column spans across a 4-column grid; work cards offset every second card 48px on desktop; press clippings flow in 1/2/3 masonry columns. Gaps sit at 20–36px.

Breakpoints are Tailwind's (640, 768, 1024, 1280). The hero holds a fixed avatar column at every width (112px phone, 220px tablet, 280px from 1280px) so the name stickers and the avatar never overlap.

## Elevation & Depth

Depth is physical: stickers sit on paper and lift slightly off it. Every sticker carries a solid white die-cut ring as its first shadow, then a soft plum drop shadow. Nothing uses ambient UI elevation or glassmorphism.

**Shadow Vocabulary:**
- **Sticker** (`0 0 0 4px #fff, 0 1px 0 rgba(43,29,63,.06), 0 6px 14px -6px rgba(43,29,63,.35)`): every flat content sticker.
- **Sticker Lift** (`0 0 0 4px #fff, 0 2px 0 rgba(43,29,63,.06), 0 14px 24px -10px rgba(43,29,63,.4)`): the photo sticker.
- **Puffy** (`0 0 0 5px #fff, inset 0 -5px 0 rgba(43,29,63,.14), inset 0 5px 8px rgba(255,255,255,.55)` plus Sticker Lift): name stickers, page titles, role labels, every fourth achievement. The inset bottom band is the pressed rim of a fully rounded sticker, not a side stripe; the detector's `side-tab` rule is ignored for `src/app/globals.css` in `.impeccable/config.json` for this reason.
- **Die-cut figure** (four 3px white `drop-shadow`s plus `0 10px 12px rgba(43,29,63,.3)`): the cut-out avatar, following its alpha. Sparkles and stars use a 2px version.
- **Binder** (`0 2px 0 rgba(43,29,63,.05), 0 30px 60px -30px rgba(43,29,63,.45)`): the binder sheet on the desk.

### Named Rules
**The Cut Edge Rule.** Every sticker has a white die-cut edge (4px, 5px when puffy). A coloured box without the white edge is not part of this world.

## Shapes

Everything is rounded. Stickers default to 18px corners; page titles 22px; name stickers 26px; the binder 20px on phones and 28px from 640px. Pills (999px) for buttons, chips, the status sticker and the visitor counter. Achievement stickers vary their cut on purpose: full pill, 22px rectangle, and opposed leaf corners (28px/8px). Images sit inside stickers at 12px (10px in photo stickers). Index tabs round only their outer edge (14px). Hairlines are 2px pink-tinted borders on tables and fact lists, and dashed for perforations.

## Components

### Sticker (the base primitive)
The world's only container. Tones: pink (Deep Pink, white text), cyan, lemon, lilac, mint, peach, paper (all Ink). Flat or puffy. A tilt prop is clamped to ±3° in code; content stickers use ±0.5–1.5°, titles and labels up to ±3°.

### Page Title
A puffy label sticker holding an `h2` at Headline size, optionally followed by a Hand Note aside in Muted Plum.

### Buttons
Chunky pills with a 3px Ink border, 48px tall, 24px side padding, Label type, a lucide icon at 20px.
- **Primary:** Deep Pink fill, white text, soft pink glow `0 4px 10px -4px rgba(216,31,120,.7)`; hover Pressed Pink.
- **Secondary:** white fill, Ink text; hover Lemon.
- **Active:** 1px press-down. **Focus:** global 3px Ink outline, 3px offset.
Smaller pills (2px border, 40–44px tall, 14px padding) serve project links, copy-email and filters; the active filter fills Ink with white text.

### Index Tabs
Vertical-text tabs on the right rail, one sticker tone each, outer corners 14px. Resting 36px wide, hover 42px, current 44px (46/52/56px from 640px) with a deeper shadow and `aria-current="location"`.

### Role Sticker
A white paper card held by a coloured puffy name label overlapping its top edge (company · years), tone by role kind. Inside: logo, role, metadata line, pink-dot bullets.

### Featured Project Sticker
Paper sticker with washi tape, a 12px image well on Lilac Wash, title, description, "my part", an optional mint result chip, stack line, link pills.

### Achievement Sticker
Toned sticker in one of several cuts: icon, Stat value, title, detail.

### Copy Email
The address always printed as selectable text beside a "copy" pill, with a polite live region, so contact works without a mail client.

### Signature: The Peel
A white photo sticker (Sticker Lift) resting at 2°, with a lifted bottom-right corner. Activating "peel for a fun fact" swings it on its top-left corner (−58°, fades) over 500ms `cubic-bezier(.22,1,.36,1)`, revealing a ruled backing paper with a fun fact and "another one". Under reduced motion it is a static swap.

### Decoration
Washi tape: 22×84px strips at 90% opacity with torn zigzag ends, in five tints and five patterns (diagonal stripe, polka dots, gingham, grid, scallop). Vary the pattern between neighbouring strips.

Deco stickers (`Deco` in `Sticker.tsx`): authored SVG heart, cloud, flower, crescent moon, bow, naruto (ramen fish-cake spiral) and mushroom, each with a white die-cut edge. Heart, cloud and mushroom can carry a tiny kawaii face (dot eyes, smile, pink cheeks). Plus four-point sparkles and five-point stars.

All decoration is `aria-hidden` and non-interactive. It sits in empty margins or on a card's outer corner, never over text, a logo or a button. Decorations placed beside a section title's handwritten note show only at xl or 2xl widths, where there is room for them.

### Cursors
Two authored SVG cursors (32px, in `globals.css`):
- **Arrow:** a hot-pink sticker arrow with an ink outline and a white die-cut edge, used everywhere. Hotspot 4,3; it falls back to `auto`.
- **Star wand:** a lemon star on a lilac wand, used on links, buttons and anything else clickable. Hotspot on the star at 8,7; it falls back to `pointer`.

The text cursor stays native on selectable or typed text (inputs and the email address). The rules are unlayered, so they win over Tailwind's cursor utilities. In the data URLs, `#` must be written `%23`, or the image breaks.

## Do's and Don'ts

### Do:
- **Do** put every fact a recruiter needs on a sticker in plain Zen Maru Gothic words.
- **Do** give every sticker its white die-cut edge (4px, 5px puffy).
- **Do** keep sticker tilt within ±3° (the Sticker component clamps it); content stickers sit at ±0.5–1.5°.
- **Do** use Ink #2b1d3f on cyan, lemon, lilac, mint, peach and paper.
- **Do** use white text only on Deep Pink #d81f78 (4.79:1) or Pressed Pink #c2186a.
- **Do** hold long-form prose at about 68ch.
- **Do** vary cuts, spans and offsets so sheets never read as a uniform card grid.
- **Do** honour `prefers-reduced-motion`: the global reset stops all animation and transitions, and the peel becomes a static swap.

### Don't:
- **Don't** put white text on Hot Pink #ff4fa3 (3.04:1).
- **Don't** use Muted Plum on Lilac (3.86:1); use Ink.
- **Don't** add eyebrows or kickers (small uppercase tracked labels above headings); a title sticker is the heading.
- **Don't** nest cards: a sticker may hold a chip or an image, never another content sticker.
- **Don't** tilt a sticker past 3°, or set a fact in Coming Soon.
- **Don't** treat the `.puffy` inset rim as a side-tab stripe or "fix" it; it is the sticker's pressed rim and the detector ignore is deliberate.
- **Don't** fall back to the old isaOS desktop costume (windows, title bars, OS chrome) or a plain white PM template.
