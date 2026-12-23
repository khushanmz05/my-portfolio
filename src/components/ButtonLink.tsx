import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  /** "project" borrows the colours of the themed surface it sits on. */
  variant?: "primary" | "secondary" | "project";
  external?: boolean;
  download?: boolean;
  children: ReactNode;
  className?: string;
};

const base =
  "inline-flex min-h-12 items-center justify-center rounded-xl px-6 font-bold transition motion-safe:active:scale-[0.97]";

export const buttonStyles = {
  primary: `${base} bg-fill text-on-fill hover:bg-ink`,
  secondary: `${base} bg-card text-ink hover:text-fill`,
  project: `${base} bg-(--p-ink) text-(--p-bg) hover:underline`,
};

export default function ButtonLink({
  href,
  variant = "primary",
  external = false,
  download = false,
  children,
  className = "",
}: ButtonLinkProps) {
  const classes = `${buttonStyles[variant]} ${className}`.trim();
  const isInternal = href.startsWith("/") && !download;

  if (isInternal && !external) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
    </a>
  );
}
