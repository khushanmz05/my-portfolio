import Link from "next/link";
import Container from "@/components/Container";
import { site, socials } from "@/data/site";

const links = [
  ...socials.map((s) => ({ ...s, download: false })),
  { label: "Download CV", href: site.cvPath, external: false, download: true },
];

export default function SiteFooter() {
  return (
    <footer className="relative mt-4">
      <Container>
        <div className="border-t border-line py-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-lg font-medium text-ink">
            Let&apos;s build something useful.
          </p>
          <p className="mt-1 text-sm text-mute">
            Based in Spain. Open to full-stack and AI engineering internships.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="tap text-ink transition hover:text-fill"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                download={link.download || undefined}
                className="tap text-ink transition hover:text-fill"
              >
                {link.label}
              </a>
            ),
          )}
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-2 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <Link href="/" className="tap transition hover:text-fill">
          Khushan Kanakrai, Software Engineering
        </Link>
      </div>
        </div>
      </Container>
    </footer>
  );
}
