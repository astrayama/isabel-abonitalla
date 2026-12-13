'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { EMAIL } from '@/data/profile';
import { cn } from '@/lib/utils';

// The address is always on the page as text, so it still works when a mail app won't open
export default function CopyEmail({ className }: { className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState('copied');
    } catch {
      setState('failed');
    }
    window.setTimeout(() => setState('idle'), 2400);
  };

  return (
    <div className={cn('flex flex-wrap items-center gap-x-2 gap-y-1', className)}>
      <span className="font-bold break-all select-all">{EMAIL}</span>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3 text-sm font-black text-ink transition-colors hover:bg-lemon"
      >
        {state === 'copied' ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {state === 'copied' ? 'copied' : 'copy'}
      </button>
      <span aria-live="polite" className="sr-only">
        {state === 'copied' ? 'Email address copied' : state === 'failed' ? 'Copy failed; select the address to copy it' : ''}
      </span>
      {state === 'failed' && <span className="text-sm font-bold text-muted">select the address to copy it</span>}
    </div>
  );
}
