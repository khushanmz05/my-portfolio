"use client";

import { useRef, type ReactNode } from "react";
import { useBeats } from "@/components/motion/useBeats";

const beats = [0, 1300];

/** The mark carries the meaning, so the drawings still read without colour. */
const Cross = ({ x, y }: { x: number; y: number }) => (
  <path data-fault d={`M${x - 9} ${y - 9}l18 18m0-18-18 18`} className="stroke-ink" />
);
const Tick = ({ x, y }: { x: number; y: number }) => (
  <path data-fix d={`M${x - 11} ${y}l8 8 15-17`} className="stroke-fill" />
);

const drawings = {
  computer: (
    <>
      <rect x="38" y="14" width="124" height="80" rx="8" className="fill-bg stroke-ink" />
      <path d="M100 94v18M72 114h56" className="stroke-ink" />
      <Cross x={100} y={54} />
      <Tick x={100} y={54} />
    </>
  ),
  printer: (
    <>
      <path d="M66 46V16h68v30" className="stroke-ink" />
      <rect x="40" y="46" width="120" height="42" rx="8" className="fill-bg stroke-ink" />
      <path d="M62 74h76" className="stroke-ink" />
      <Cross x={142} y={106} />
      <g data-fix>
        <path d="M66 74h68v42H66z" className="fill-fill stroke-fill" />
        <path d="M78 90h44M78 102h28" className="stroke-on-fill" />
      </g>
    </>
  ),
  network: (
    <>
      <rect x="22" y="40" width="46" height="46" rx="8" className="fill-bg stroke-ink" />
      <rect x="132" y="40" width="46" height="46" rx="8" className="fill-bg stroke-ink" />
      <g data-fault className="stroke-ink">
        <path d="M68 63h12M120 63h12M91 54l18 18m0-18-18 18" />
      </g>
      <path data-fix d="M68 63h64" className="stroke-fill" strokeWidth="8" />
    </>
  ),
  camera: (
    <>
      <path data-fix d="M112 58 186 26v86Z" className="fill-fill stroke-fill" />
      <path d="M20 26v62M20 57h22" className="stroke-ink" />
      <rect x="42" y="38" width="72" height="38" rx="8" className="fill-bg stroke-ink" />
      <circle cx="96" cy="57" r="7" className="stroke-ink" />
      <Cross x={150} y={57} />
    </>
  ),
  talk: (
    <>
      <path d="M30 18h88a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H60L42 86V70H30a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z" className="fill-bg stroke-ink" />
      <path d="M64 38c0-14 20-14 20-1 0 8-10 8-10 15M74 60v.5" className="stroke-ink" />
      <g data-fix>
        <path d="M100 56h70a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8h-8v14l-16-14h-46a8 8 0 0 1-8-8V64a8 8 0 0 1 8-8Z" className="fill-fill stroke-fill" />
        <path d="m123 79 9 9 16-18" className="stroke-on-fill" />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

/** Where each drawing starts, so it lines up with the text under it. */
const left: Record<keyof typeof drawings, number> = {
  computer: 35,
  printer: 37,
  network: 19,
  camera: 17,
  talk: 19,
};

export type RepairKind = keyof typeof drawings;

/** A small drawing that arrives broken and gets fixed once it is in view. */
export default function RepairScene({ kind }: { kind: RepairKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const beat = useBeats(ref, beats);

  return (
    <div ref={ref} data-scene="repair" data-beat={beat === beats.length ? "done" : beat}>
      <svg
        aria-hidden="true"
        viewBox={`${left[kind]} 0 ${200 - left[kind]} 124`}
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-32 w-auto"
      >
        {drawings[kind]}
      </svg>
    </div>
  );
}
