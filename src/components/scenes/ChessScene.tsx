"use client";

import { useRef } from "react";
import { useBeats } from "@/components/motion/useBeats";
import { boardAfter, mateMoves } from "@/components/scenes/chess";

const beats = mateMoves.map((_, index) => 500 + index * 720);

const translateTo = (square: string) =>
  `translate(${(square.charCodeAt(0) - 97) * 100}%, ${(8 - Number(square[1])) * 100}%)`;

type ChessSceneProps = {
  still: boolean;
  /** Shown beside the verdict, under the board. */
  caption?: string;
  className: string;
};

export default function ChessScene({ still, caption, className }: ChessSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const beat = useBeats(ref, beats, still);
  const verdict = mateMoves[beat - 1]?.verdict ?? "Nothing";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-scene={still ? undefined : "chess"}
      data-beat={beat === beats.length ? "done" : beat}
      className={className}
    >
      <div
        className={`chessboard @container relative aspect-square overflow-hidden rounded-2xl text-board-piece ${caption ? "" : "h-full"}`}
      >
        {boardAfter(beat).map((p) => (
          <span
            key={p.id}
            style={{ transform: translateTo(p.square) }}
            className={`absolute left-0 top-0 grid h-1/8 w-1/8 place-items-center text-[9cqw] leading-none transition duration-[420ms] ease-out ${p.captured ? "opacity-0" : ""}`}
          >
            {/* U+FE0E keeps phones from swapping the pawn for an emoji. */}
            {`${p.piece}\uFE0E`}
          </span>
        ))}
      </div>

      {caption && (
        <div className="mt-3 flex justify-between gap-4 text-lg font-bold">
          <span data-verdict>{verdict}</span>
          <span>{caption}</span>
        </div>
      )}
    </div>
  );
}
