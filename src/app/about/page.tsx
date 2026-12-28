import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import CornerShapes from "@/components/CornerShapes";
import JourneyMap from "@/components/scenes/JourneyMap";
import SocialIcon from "@/components/SocialIcon";
import { places } from "@/data/places";
import { site, socials } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "I came to software through hardware: from IT support in Mozambique to full-stack and AI engineering in Barcelona.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="relative">
        <CornerShapes />

        <Container>
          <div className="relative grid gap-x-16 pt-24 lg:min-h-[min(calc(100svh-4.75rem),52rem)] lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:pt-10">
            <div className="lg:col-start-2 lg:row-start-2">
              <h1 className="wrap-break-word text-5xl font-bold leading-[1.05] tracking-tight xl:text-6xl">
                Hello, I&rsquo;m{" "}
                <span className="text-fill">Khushan Kanakrai</span>
              </h1>
              <p className="mt-3 text-2xl text-fill md:text-3xl">
                Software engineering student
              </p>
            </div>

            <div className="mx-auto mt-8 w-full max-w-md lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:max-w-none lg:self-center lg:py-8">
              <JourneyMap />
            </div>

            <div className="relative z-10 pb-16 pt-10 lg:col-start-2 lg:row-start-3 lg:pt-8">
              <div className="max-w-xl space-y-5 text-lg leading-8 text-mute">
                <p>
                  I came to software through hardware. Before I was writing
                  React or running local models, I was reinstalling Windows and
                  tracing why a client&apos;s network had dropped. I still start
                  from the failure, not the framework.
                </p>
                <p>
                  I&apos;m studying at Epitech Barcelona and working on two
                  projects, AREA and ShadowLens. I&apos;m looking for a
                  full-stack or AI engineering internship. I speak Portuguese
                  and English, and beginner Spanish and French.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`mailto:${site.email}`}>Get in touch</ButtonLink>
                <ButtonLink href="/projects" variant="secondary">
                  See the work
                </ButtonLink>
              </div>

              <p className="mt-5">
                <a
                  href={`mailto:${site.email}`}
                  className="tap break-all transition hover:text-fill"
                >
                  {site.email}
                </a>
              </p>
              <ul className="mt-4 flex gap-3">
                {socials.map(
                  ({ label, href }) =>
                    label !== "Email" && (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-fill text-on-fill transition hover:bg-ink motion-safe:active:scale-[0.97]"
                        >
                          <SocialIcon name={label} />
                        </a>
                      </li>
                    ),
                )}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-card py-16 md:py-20">
        <Container>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Where I&apos;ve lived
          </h2>
          <ol className="mt-10 grid gap-12 lg:grid-cols-3 lg:gap-10">
            {places.map((place) => (
              <li key={place.name}>
                <h3 className="text-2xl font-bold tracking-tight">
                  {place.name}
                </h3>
                <p className="mt-1 font-bold text-fill">{place.when}</p>
                <div className="mt-3 max-w-xl space-y-3 leading-7 text-mute">
                  {place.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
