"use client";

import Link from "next/link";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { settle, type Point } from "@/components/motion/settle";

type ThrowCardProps = {
  href: string;
  external: boolean;
  label: string;
  /** Resting tilt in degrees. */
  tilt: number;
  /** Milliseconds before the card is dealt. */
  delay: number;
  className: string;
  children: ReactNode;
};

type Grab = {
  /** Pointer position minus card offset. */
  origin: Point;
  from: Point;
  last: Point & { time: number };
  velocity: Point;
  moved: boolean;
};

/** Below this many pixels a press is still a click. */
const CLICK_SLOP = 6;
/** Gap kept between a thrown card and the edge of the screen. */
const EDGE = 16;

let topCard = 20;

/** A link that can also be picked up and thrown. */
export default function ThrowCard({
  href,
  external,
  label,
  tilt,
  delay,
  className,
  children,
}: ThrowCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const offset = useRef<Point>({ x: 0, y: 0 });
  const grab = useRef<Grab | null>(null);
  const ignoreClick = useRef(false);

  const place = (point: Point, degrees: number) => {
    offset.current = point;
    ref.current!.style.translate = `${point.x}px ${point.y}px`;
    ref.current!.style.rotate = `${degrees}deg`;
  };

  // A new screen size could leave a thrown card out of reach, so deal it back.
  useEffect(() => {
    let width = innerWidth;
    const reset = () => {
      if (innerWidth === width || !ref.current) return;
      width = innerWidth;
      offset.current = { x: 0, y: 0 };
      ref.current.style.translate = "";
      ref.current.style.rotate = "";
    };
    addEventListener("resize", reset);
    return () => removeEventListener("resize", reset);
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    const from = { x: event.clientX, y: event.clientY };
    grab.current = {
      origin: { x: from.x - offset.current.x, y: from.y - offset.current.y },
      from,
      last: { ...from, time: event.timeStamp },
      velocity: { x: 0, y: 0 },
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const held = grab.current;
    if (!held) return;
    const { clientX: x, clientY: y, timeStamp: time } = event;

    if (!held.moved) {
      if (Math.hypot(x - held.from.x, y - held.from.y) < CLICK_SLOP) return;
      held.moved = true;
      event.currentTarget.style.transition = "none";
      event.currentTarget.style.zIndex = String(++topCard);
    }

    const passed = Math.max(8, time - held.last.time);
    held.velocity = {
      x: (x - held.last.x) / passed,
      y: (y - held.last.y) / passed,
    };
    held.last = { x, y, time };
    const lean = Math.max(-9, Math.min(9, held.velocity.x * 5));
    place({ x: x - held.origin.x, y: y - held.origin.y }, tilt + lean);
  };

  const onRelease = (event: PointerEvent<HTMLAnchorElement>) => {
    const held = grab.current;
    grab.current = null;
    if (!held?.moved) return;

    // The browser fires a click right after this. It should not open the link.
    ignoreClick.current = true;
    setTimeout(() => (ignoreClick.current = false));

    const card = event.currentTarget;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paused = event.timeStamp - held.last.time > 80;
    const velocity = calm || paused ? { x: 0, y: 0 } : held.velocity;

    const { x, y } = offset.current;
    const box = card.getBoundingClientRect();
    const area = card.closest("section")!.getBoundingClientRect();
    const rest = settle(offset.current, velocity, {
      minX: Math.min(0, EDGE - (box.left - x)),
      maxX: Math.max(0, document.documentElement.clientWidth - EDGE - (box.right - x)),
      minY: Math.min(0, area.top - (box.top - y)),
      maxY: Math.max(0, area.bottom - (box.bottom - y)),
    });

    card.style.transition = calm
      ? "none"
      : "translate 0.52s cubic-bezier(0.16, 1, 0.3, 1), rotate 0.52s cubic-bezier(0.16, 1, 0.3, 1), scale 0.3s ease-out";
    place(rest, tilt);
  };

  return (
    <Link
      ref={ref}
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      draggable={false}
      onDragStart={(event) => event.preventDefault()}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      onClickCapture={(event) => {
        if (!ignoreClick.current) return;
        event.preventDefault();
        event.stopPropagation();
      }}
      style={{ animationDelay: `${delay}ms` }}
      className={`deal absolute block cursor-grab touch-pan-y select-none rounded-2xl shadow-2xl transition-transform duration-300 ease-out hover:z-10 focus-visible:z-10 active:cursor-grabbing motion-safe:hover:scale-[1.03] motion-safe:focus-visible:scale-[1.03] ${className}`}
    >
      {children}
    </Link>
  );
}
