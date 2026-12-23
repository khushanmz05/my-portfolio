import Link from "next/link";
import type { ReactNode } from "react";

type ThemedLinkProps = { href: string; external?: boolean; children: ReactNode };

/** Underlined link that takes the colour of the project surface it sits on. */
export default function ThemedLink({ href, external = false, children }: ThemedLinkProps) {
  const className = "tap link-line font-bold";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
