"use client";

import { useEffect, useState, type RefObject } from "react";

/** How many beats have passed after `elapsed` milliseconds. */
export function beatAt(beats: readonly number[], elapsed: number) {
  const next = beats.findIndex((beat) => beat > elapsed);
  return next === -1 ? beats.length : next;
}

const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);

/** Mostly visible, or filling much of a screen too short to show it all. */
const inView = (entry: IntersectionObserverEntry) =>
  entry.intersectionRatio >= 0.45 ||
  entry.intersectionRect.height >= innerHeight * 0.45;

/**
 * Plays a scene once, when it scrolls into view. Returns the number of beats
 * passed, so `beats.length` means finished. It starts out finished: without
 * JavaScript, or with reduced motion, visitors simply see the end result. The
 * scene only rewinds while it is off screen, so nothing visible disappears.
 *
 * `beats` are times in milliseconds and must keep the same identity.
 */
export function useBeats(
  ref: RefObject<HTMLElement | null>,
  beats: readonly number[],
  still = false,
) {
  const [beat, setBeat] = useState(beats.length);

  useEffect(() => {
    const element = ref.current;
    if (!element || still) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout>;
    const play = () => {
      const start = performance.now();
      const tick = () => {
        const elapsed = performance.now() - start;
        const now = beatAt(beats, elapsed);
        setBeat(now);
        if (now < beats.length) timer = setTimeout(tick, beats[now] - elapsed);
      };
      tick();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (inView(entry)) {
          observer.disconnect();
          play();
        } else if (!entry.isIntersecting) {
          setBeat(0);
        }
      },
      { threshold: thresholds },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [ref, beats, still]);

  return beat;
}
