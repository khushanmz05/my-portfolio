"use client";

import { useRef } from "react";
import { useBeats } from "@/components/motion/useBeats";

const beats = [0, 1200];

export type Bar = { count: number; label: string };

/** Commits per week. Only the tallest bar is labelled; the rest show theirs on hover. */
export default function CommitBars({ bars }: { bars: Bar[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const beat = useBeats(ref, beats);
  const max = Math.max(...bars.map((bar) => bar.count));
  const tallest = bars.findIndex((bar) => bar.count === max);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-scene="bars"
      data-beat={beat === beats.length ? "done" : beat}
      className="flex h-48 gap-1.5 border-b border-mute pt-8 sm:gap-2.5"
    >
      {bars.map((bar, index) => (
        <div key={bar.label} data-bar className="group relative flex h-full min-w-0 flex-1 items-end">
          <div
            className="bar relative w-full rounded-t bg-fill transition-colors group-hover:bg-ink"
            style={{
              height: `max(2px, ${(bar.count / max) * 100}%)`,
              animationDelay: `${index * 45}ms`,
            }}
          />
          {index === tallest && (
            <span data-top className="absolute inset-x-0 -top-7 text-center font-bold group-hover:invisible">
              {bar.count}
            </span>
          )}
          <span
            data-tip
            className={`pointer-events-none invisible absolute -top-8 z-10 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-sm text-on-fill group-hover:visible ${
              index < bars.length / 2 ? "left-0" : "right-0"
            }`}
          >
            {bar.count} {bar.count === 1 ? "commit" : "commits"}, week of {bar.label}
          </span>
        </div>
      ))}
    </div>
  );
}
