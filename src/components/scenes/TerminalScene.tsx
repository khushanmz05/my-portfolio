"use client";

import { useRef } from "react";
import { useBeats } from "@/components/motion/useBeats";
import { lines, revealTimes } from "@/components/scenes/terminal";

/** Untyped text stays in place but invisible, so lines never reflow. */
function Typed({ text, shown }: { text: string; shown: number }) {
  return (
    <>
      <span>{text.slice(0, shown)}</span>
      {shown < text.length && (
        <span className="invisible">{text.slice(shown)}</span>
      )}
    </>
  );
}

export default function TerminalScene({ still }: { still: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const beat = useBeats(ref, revealTimes, still);
  const done = beat === revealTimes.length;

  let left = beat;
  const take = (text: string) => {
    const shown = Math.min(Math.max(left, 0), text.length);
    left -= text.length;
    return shown;
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-scene={still ? undefined : "type"}
      data-beat={done ? "done" : beat}
      className="w-full rounded-2xl bg-term p-5 font-mono text-sm leading-7 text-term-ink sm:p-7 sm:text-base sm:leading-8"
    >
      {lines.map(([who, text]) => {
        const whoShown = take(who);
        const textShown = take(text);
        return (
          <p key={text} className="break-words">
            <span className="text-term-accent">
              <Typed text={who} shown={whoShown} />
            </span>{" "}
            <Typed text={text} shown={textShown} />
          </p>
        );
      })}
    </div>
  );
}
