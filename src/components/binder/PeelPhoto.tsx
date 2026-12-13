'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { funFacts } from '@/data/funFacts';
import { cn } from '@/lib/utils';
import { Deco } from './Sticker';

const FIRST_FACT = Math.max(0, funFacts.findIndex((fact) => fact.includes('tarot')));

// The peel: a photo sticker with a lifted corner. Peeling it back shows a fun fact on the backing paper.
export default function PeelPhoto() {
  const [peeled, setPeeled] = useState(false);
  const [factIndex, setFactIndex] = useState(FIRST_FACT);

  const toggle = () => {
    if (peeled) {
      setPeeled(false);
      return;
    }
    setPeeled(true);
  };

  const nextFact = () => setFactIndex((i) => (i + 1) % funFacts.length);

  return (
    <figure className="m-0 flex flex-col items-center gap-3">
      <div className="relative h-[300px] w-[236px]">
        <Deco shape="bow" className="-top-6 left-1/2 z-20 size-14 -translate-x-1/2" />
        {/* Backing paper with the fun fact; always in the accessibility tree once revealed */}
        <div
          className={cn(
            'absolute inset-0 flex flex-col rounded-[16px] border-2 border-dashed border-[#e7c3d6] bg-[repeating-linear-gradient(0deg,#fff_0_27px,#ffd7ea_27px_28px)] p-4',
            peeled ? 'visible' : 'invisible'
          )}
          aria-hidden={!peeled}
        >
          <p className="m-0 text-[15px] font-black text-ink">Fun fact</p>
          <p className="m-0 mt-2 font-hand text-[17px] leading-[1.5] text-ink">{funFacts[factIndex]}</p>
          <button
            type="button"
            onClick={nextFact}
            className="mt-auto self-start rounded-full border-2 border-ink bg-lemon px-3 py-1.5 text-sm font-black"
          >
            another one
          </button>
        </div>

        {/* The photo sticker, hinged on its top-left corner */}
        <div
          className={cn(
            'sticker-lift absolute inset-0 origin-top-left rounded-[16px] bg-white p-2.5 pb-10 transition-[rotate,translate,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]',
            peeled ? 'pointer-events-none -translate-x-[18%] -translate-y-[4%] rotate-[-58deg] opacity-0' : 'rotate-[2deg]'
          )}
          aria-hidden={peeled}
        >
          <Image
            src="/images/isa.png"
            alt="Photo of Isabel"
            width={853}
            height={1280}
            sizes="236px"
            className="block h-[246px] w-full rounded-[10px] object-cover object-[50%_18%]"
          />
          <span className="absolute inset-x-0 bottom-2 text-center font-hand text-xl text-ink">isabel</span>
          {/* Lifted corner hint */}
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-0 size-9 rounded-tl-[14px] rounded-br-[16px] bg-[linear-gradient(135deg,#fff_45%,#f3dcea_46%,#e7c3d6)] shadow-[-3px_-3px_6px_-3px_rgba(43,29,63,0.35)]"
          />
        </div>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={peeled}
        className="inline-flex min-h-11 items-center rounded-full border-[3px] border-ink bg-white px-4 font-black hover:bg-lemon"
      >
        {peeled ? 'stick it back' : 'peel for a fun fact'}
      </button>
    </figure>
  );
}
