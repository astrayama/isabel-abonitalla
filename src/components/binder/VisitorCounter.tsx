'use client';

import React, { useEffect, useState } from 'react';
import { Sticker } from './Sticker';

// Counts this visit; hides itself if the count can't be fetched rather than showing a placeholder
export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/visitors', { method: 'POST' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.count === 'number' && data.count > 0) setCount(data.count);
      })
      .catch(() => {});
  }, []);

  if (count === null) return null;
  return (
    <Sticker tone="lilac" tilt={-2} className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[15px] font-black">
      <span className="tabular-nums">visitor #{count.toLocaleString('en-US')}</span>
      <span className="font-bold">· thanks for stopping by</span>
    </Sticker>
  );
}
