import React from 'react';
import { cn } from '@/lib/utils';

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[3px] border-ink px-6 text-[17px] font-black no-underline transition-[transform,box-shadow,background-color] duration-150 active:translate-y-[1px]';

export const buttonStyles = {
  primary: cn(base, 'bg-pink-deep text-white shadow-[0_4px_10px_-4px_rgba(216,31,120,0.7)] hover:bg-[#c2186a]'),
  secondary: cn(base, 'bg-white text-ink hover:bg-lemon'),
};

export function ButtonLink({
  href,
  variant = 'secondary',
  external,
  className,
  children,
}: {
  href: string;
  variant?: 'primary' | 'secondary';
  external?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={cn(buttonStyles[variant], className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
