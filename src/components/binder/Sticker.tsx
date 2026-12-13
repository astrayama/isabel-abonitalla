import React from 'react';
import type { Tint } from '@/data/profile';
import { cn } from '@/lib/utils';

export type Tone = Tint | 'paper';

// White text only sits on the deep pink, which keeps it above 4.5:1; every other tone carries ink
export const toneClass: Record<Tone, string> = {
  pink: 'bg-pink-deep text-white',
  cyan: 'bg-cyan text-ink',
  lemon: 'bg-lemon text-ink',
  lilac: 'bg-lilac text-ink',
  mint: 'bg-mint text-ink',
  peach: 'bg-peach text-ink',
  paper: 'bg-white text-ink',
};

type StickerProps<T extends React.ElementType> = {
  as?: T;
  tone?: Tone;
  // Degrees; kept small so every sticker stays easy to read
  tilt?: number;
  puffy?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'className' | 'style' | 'children'>;

export function Sticker<T extends React.ElementType = 'div'>({
  as,
  tone = 'paper',
  tilt = 0,
  puffy = false,
  className,
  style,
  children,
  ...rest
}: StickerProps<T>) {
  const Component = as ?? 'div';
  const angle = Math.max(-3, Math.min(3, tilt));
  return (
    <Component
      className={cn('rounded-[18px]', puffy ? 'puffy' : 'sticker', toneClass[tone], className)}
      style={{ rotate: angle ? `${angle}deg` : undefined, ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
}

// A strip of washi tape holding something down; purely decorative
export type WashiPattern = 'stripe' | 'dots' | 'gingham' | 'grid' | 'scallop';

export function Washi({
  className,
  tone = 'lemon',
  pattern = 'stripe',
  style,
}: {
  className?: string;
  tone?: 'lemon' | 'pink' | 'cyan' | 'lilac' | 'mint';
  pattern?: WashiPattern;
  style?: React.CSSProperties;
}) {
  const colors: Record<string, [string, string]> = {
    lemon: ['#fff07a', '#fff9c4'],
    pink: ['#ffb3d6', '#ffe0ef'],
    cyan: ['#9fe3f7', '#dcf5fd'],
    lilac: ['#d9c4ff', '#f0e8ff'],
    mint: ['#a5ecd0', '#ddf9ee'],
  };
  const [a, b] = colors[tone];
  return (
    <span
      aria-hidden="true"
      className={cn('washi pointer-events-none absolute block h-[22px] w-[84px]', pattern !== 'stripe' && `washi-${pattern}`, className)}
      style={{ ['--washi-a' as string]: a, ['--washi-b' as string]: b, ...style }}
    />
  );
}

// A four-point sparkle, drawn rather than typed, used as a small sticker decoration
export function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={cn('pointer-events-none absolute', className)}
      style={{ filter: 'drop-shadow(0 0 0 #fff) drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff)', ...style }}
    >
      <path
        d="M20 2c1.6 9.4 8.6 16.4 18 18-9.4 1.6-16.4 8.6-18 18-1.6-9.4-8.6-16.4-18-18C11.4 18.4 18.4 11.4 20 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

// A five-point star sticker with soft rounded points
export function StarSticker({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={cn('pointer-events-none absolute', className)}
      style={{ filter: 'drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 4px 5px rgba(43,29,63,.25))', ...style }}
    >
      <path
        d="M24 4.5c1 0 1.8.6 2.2 1.5l4.6 9.6 10.5 1.4c2 .3 2.8 2.7 1.3 4.1l-7.7 7.3 1.9 10.4c.4 2-1.7 3.5-3.5 2.5L24 36.3l-9.3 5c-1.8 1-3.9-.5-3.5-2.5l1.9-10.4-7.7-7.3c-1.5-1.4-.7-3.8 1.3-4.1l10.5-1.4L21.8 6c.4-.9 1.2-1.5 2.2-1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Small die-cut deco stickers, drawn as SVG. Purely decorative and hidden from screen readers.
export type DecoShape = 'heart' | 'cloud' | 'flower' | 'moon' | 'bow' | 'naruto' | 'mushroom';

// Narutomaki: a white fish-cake slice with a scalloped rim and a pink spiral
const narutoRim = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const r = 19 + 1.6 * Math.cos(a * 12);
    pts.push(`${(24 + r * Math.cos(a)).toFixed(2)} ${(24 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
})();
const narutoSpiral = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * Math.PI * 2 * 2.4;
    const r = 1 + t * 0.95;
    pts.push(`${(24 + r * Math.cos(t)).toFixed(2)} ${(24 + r * Math.sin(t)).toFixed(2)}`);
  }
  return `M${pts.join('L')}`;
})();

const dieCut =
  'drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 4px 5px rgba(43,29,63,.22))';

// A tiny kawaii face: two dots and a smile, with pink cheeks
function Face({ x = 24, y = 27, ink = '#2b1d3f' }: { x?: number; y?: number; ink?: string }) {
  return (
    <g>
      <circle cx={x - 5} cy={y - 1} r={1.6} fill={ink} />
      <circle cx={x + 5} cy={y - 1} r={1.6} fill={ink} />
      <path d={`M${x - 2.2} ${y + 1.6}q2.2 2 4.4 0`} stroke={ink} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <ellipse cx={x - 8.5} cy={y + 2.4} rx={2.2} ry={1.3} fill="#ff8fc4" opacity={0.8} />
      <ellipse cx={x + 8.5} cy={y + 2.4} rx={2.2} ry={1.3} fill="#ff8fc4" opacity={0.8} />
    </g>
  );
}

export function Deco({
  shape,
  className,
  style,
  face = false,
}: {
  shape: DecoShape;
  className?: string;
  style?: React.CSSProperties;
  face?: boolean;
}) {
  let body: React.ReactNode;
  switch (shape) {
    case 'heart':
      body = (
        <>
          <path d="M24 42S7 32.2 7 19.8C7 13.5 11.6 9 17.2 9c3.2 0 5.4 1.6 6.8 3.8C25.4 10.6 27.6 9 30.8 9 36.4 9 41 13.5 41 19.8 41 32.2 24 42 24 42Z" fill="#ff4fa3" />
          <ellipse cx={15.5} cy={16.5} rx={3.4} ry={2.2} fill="#fff" opacity={0.6} transform="rotate(-30 15.5 16.5)" />
          {face && <Face y={24} ink="#7a0b45" />}
        </>
      );
      break;
    case 'cloud':
      body = (
        <>
          <path d="M13 38h23.5a8.5 8.5 0 0 0 1.3-16.9A11.5 11.5 0 0 0 16 18.4 9.8 9.8 0 0 0 13 38Z" fill="#fff" stroke="#c7a6ff" strokeWidth={2} />
          {face && <Face y={29} />}
        </>
      );
      break;
    case 'flower':
      body = (
        <>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx={24} cy={13} rx={7.5} ry={9} fill="#c7a6ff" transform={`rotate(${r} 24 24)`} />
          ))}
          <circle cx={24} cy={24} r={6.5} fill="#fff07a" />
        </>
      );
      break;
    case 'moon':
      body = (
        <>
          <path d="M30 6a18 18 0 1 0 12.5 30.6A15 15 0 0 1 30 6Z" fill="#fff07a" />
          {face && <Face x={18} y={27} />}
        </>
      );
      break;
    case 'bow':
      body = (
        <>
          <path d="M24 22c-6-8-17-10-18-3s9 9.5 18 6Z" fill="#ff4fa3" />
          <path d="M24 22c6-8 17-10 18-3s-9 9.5-18 6Z" fill="#ff4fa3" />
          <path d="M22 25l-6 15 5-2 3 4 1-16Zm4 0 6 15-5-2-3 4-1-16Z" fill="#d81f78" />
          <circle cx={24} cy={23.5} r={4.2} fill="#d81f78" />
        </>
      );
      break;
    case 'naruto':
      body = (
        <>
          <path d={narutoRim} fill="#fff" stroke="#f3dcea" strokeWidth={1.5} />
          <path d={narutoSpiral} stroke="#ff4fa3" strokeWidth={3.2} fill="none" strokeLinecap="round" />
        </>
      );
      break;
    case 'mushroom':
      body = (
        <>
          <path d="M18 27h12v9a6 6 0 0 1-12 0Z" fill="#fff4e6" />
          <path d="M5 27C5 15 13.5 7 24 7s19 8 19 20Z" fill="#ff4fa3" />
          <circle cx={15} cy={18} r={3.2} fill="#fff" />
          <circle cx={27} cy={13.5} r={2.6} fill="#fff" />
          <circle cx={34} cy={21} r={3} fill="#fff" />
          <circle cx={22} cy={23} r={1.8} fill="#fff" />
          {face && <Face y={32} />}
        </>
      );
      break;
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={cn('pointer-events-none absolute', className)}
      style={{ filter: dieCut, ...style }}
    >
      {body}
    </svg>
  );
}
