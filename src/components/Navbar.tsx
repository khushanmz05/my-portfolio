"use client";

import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";
import Container from "@/components/Container";
import { site } from "@/data/site";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/education", label: "Education" },
  { href: "/about", label: "About" },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

/**
 * Paints the bar in the colours of whatever project sits right below it, so it
 * reads as part of the band. Falls back to the site colours everywhere else, and
 * goes clear at the top of a page whose corner shape runs up behind it.
 */
function useBarColours(bar: RefObject<HTMLElement | null>, pathname: string) {
  useEffect(() => {
    let frame = 0;

    const paint = () => {
      frame = 0;
      if (!bar.current) return;
      const line = bar.current.offsetHeight + 1;
      const under = [
        ...document.querySelectorAll("[data-band], [data-case-header]"),
      ].find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      const colours = under && getComputedStyle(under);
      bar.current.style.setProperty("--bar-bg", colours?.backgroundColor ?? "");
      bar.current.style.setProperty("--bar-ink", colours?.color ?? "");
      bar.current.toggleAttribute(
        "data-clear",
        scrollY < 8 && document.querySelector("[data-corner]") !== null,
      );
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(paint);
    };

    paint();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [bar, pathname]);
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useBarColours(barRef, pathname);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!mobileRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !mobileRef.current) return;

      const focusables = Array.from(
        mobileRef.current.querySelectorAll<HTMLElement>("a[href], button"),
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !mobileRef.current.contains(active))) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (active === last || !mobileRef.current.contains(active))) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      ref={barRef}
      className="top-bar sticky top-0 z-50 transition-colors duration-300"
    >
      {/* Desktop navigation */}
      <Container className="top-bar-row hidden items-center justify-between py-4 md:flex">
        <Link href="/" className="tap text-lg font-bold tracking-tight">
          {site.name}
        </Link>

        <nav aria-label="Main" className="flex items-center gap-5 lg:gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className="border-b-2 border-transparent py-1 font-medium transition-colors hover:border-current aria-[current=page]:border-current"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.cvPath}
            download
            className="rounded-xl bg-(--bar-ink,var(--color-card)) px-4 py-2 font-medium text-(--bar-bg,var(--color-ink)) transition hover:underline motion-safe:active:scale-[0.97]"
          >
            Download CV
          </a>
        </nav>
      </Container>

      {/* Mobile navigation */}
      <div ref={mobileRef} className="relative md:hidden">
        <div className="top-bar-row flex items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="tap text-lg font-bold tracking-tight">
            {site.name}
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--bar-ink,var(--color-card)) text-(--bar-bg,var(--color-ink)) transition motion-safe:active:scale-[0.97]"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <m.nav
              id="mobile-navigation"
              aria-label="Main"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.75rem)] overflow-y-auto overscroll-contain bg-card px-6 py-3 text-ink shadow-xl"
            >
              {[{ href: "/", label: "Home" }, ...links].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="group flex min-h-12 items-center text-lg font-medium"
                >
                  <span className="border-b-2 border-transparent group-aria-[current=page]:border-fill">
                    {link.label}
                  </span>
                </Link>
              ))}
              <a
                href={site.cvPath}
                download
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center text-lg font-medium"
              >
                Download CV
              </a>
            </m.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
