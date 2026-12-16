"use client";

import { useState } from "react";

/** Draggable before/after comparison. Uses a native range input, so it works with keyboard and touch. */
export function BeforeAfter({ before, after, beforeStat, afterStat }: {
  before: string; after: string;
  beforeStat: { value: string; note: string };
  afterStat: { value: string; note: string };
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className="rounded-3xl border border-border bg-card p-4">
      <div className="mb-3 flex justify-between text-xs font-medium uppercase tracking-wider">
        <span className="text-muted-foreground">Before</span>
        <span className="text-accent">After</span>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt="After" className="absolute inset-0 h-full w-full object-cover" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt="Before" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
          <div className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xs shadow-lg">⇆</div>
        </div>
        <input
          type="range" min={0} max={100} value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare before and after"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl bg-muted p-3"><p className="font-serif text-2xl">{beforeStat.value}</p><p className="text-xs text-muted-foreground">{beforeStat.note}</p></div>
        <div className="rounded-xl bg-muted p-3"><p className="font-serif text-2xl">{afterStat.value}</p><p className="text-xs text-accent">{afterStat.note}</p></div>
      </div>
    </div>
  );
}
