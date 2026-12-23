"use client";

import Image from "next/image";
import { useRef } from "react";
import { useBeats } from "@/components/motion/useBeats";
import type { PictureScene } from "@/data/projects";

/**
 * join:   the halves slide together.
 * drop:   beats 1 to 3 count "3, 2, 1", then the picture falls in.
 * render: the picture appears line by line.
 */
const beatsFor: Record<PictureScene, readonly number[]> = {
  join: [0, 850],
  drop: [0, 480, 960, 1440, 2290],
  render: [0, 1700],
};
const none: readonly number[] = [];

type PictureFrameProps = {
  src: string;
  alt: string;
  priority: boolean;
  scene?: PictureScene;
};

export default function PictureFrame({ src, alt, priority, scene }: PictureFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const beats = scene ? beatsFor[scene] : none;
  const beat = useBeats(ref, beats, !scene);
  const done = beat === beats.length;

  const picture = {
    src,
    fill: true,
    sizes: "(min-width: 1024px) 60vw, 100vw",
    className: "rounded-2xl object-cover object-top",
  };

  return (
    <div
      ref={ref}
      data-scene={scene}
      data-beat={scene && (done ? "done" : beat)}
      className={`relative aspect-video w-full rounded-2xl ${scene === "drop" ? "" : "overflow-hidden"}`}
    >
      {scene === "drop" && beat < 4 && (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center rounded-2xl border-[3px] border-dashed text-8xl font-bold tracking-tighter sm:text-9xl"
        >
          {beat > 0 && (
            <span key={beat} data-count>
              {4 - beat}
            </span>
          )}
        </div>
      )}

      <Image {...picture} alt={alt} priority={priority} />
      {scene === "join" && !done && <Image {...picture} alt="" />}

      {scene === "render" && beat === 1 && (
        <div aria-hidden="true" className="scan absolute inset-0 border-t-[3px]" />
      )}
    </div>
  );
}
