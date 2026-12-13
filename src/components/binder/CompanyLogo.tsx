'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import type { Experience } from '@/data/experiences';

// A round logo sticker; falls back to the company's initial
export default function CompanyLogo({ exp }: { exp: Experience }) {
  const [imgError, setImgError] = useState(false);
  return (
    <span className="sticker relative flex size-11 flex-none items-center justify-center overflow-hidden rounded-full bg-white">
      {exp.logoUrl && !imgError ? (
        <Image src={exp.logoUrl} alt="" fill sizes="44px" className="object-contain p-1.5" onError={() => setImgError(true)} />
      ) : (
        <span aria-hidden="true" className="text-lg font-black text-ink">{exp.company.charAt(0)}</span>
      )}
    </span>
  );
}
