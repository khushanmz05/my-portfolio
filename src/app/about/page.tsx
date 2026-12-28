import type { Metadata } from "next";
import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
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
        {/* Reaches up behind the top bar, which stays clear while this is under it. */}
        <svg
          data-corner
          aria-hidden="true"
          viewBox="0 0 360 240"
          className="absolute -top-24 left-0 w-56 text-card sm:w-72 lg:w-[25vw]"
        >
          <path
            fill="currentColor"
            d="M0 0h326c44 62 40 116-4 156-36 32-86 36-140 34C96 187 42 184 0 240Z"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 390 290"
          className="absolute bottom-0 right-0 hidden w-[27vw] text-card lg:block"
        >
          <path
            fill="currentColor"
            d="M390 0v290H34C-8 232-14 176 30 136c36-32 84-38 140-36 96 4 172 10 220-100Z"
          />
        </svg>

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

            <div className="relative mt-10 flex justify-center self-end lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:mt-0">
              <div
                aria-hidden="true"
                className="absolute bottom-[12%] right-1/2 h-[14%] w-screen bg-line"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-[58%] h-[78%] w-[19%] origin-bottom bg-line motion-safe:animate-[grow_0.7s_0.15s_cubic-bezier(0.16,1,0.3,1)_backwards]"
              />
              <div
                aria-hidden="true"
                className="absolute right-[36%] top-[3%] aspect-square w-[58%] rounded-full bg-fill motion-safe:animate-[pop_0.7s_cubic-bezier(0.16,1,0.3,1)_backwards]"
              />
              {/* A ground line for the photo where no section starts right below it. */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-1 w-screen -translate-x-1/2 bg-line lg:hidden"
              />
              <Image
                src="/khushan-cutout.webp"
                alt="Khushan Kanakrai"
                width={666}
                height={1465}
                priority
                sizes="(min-width: 1024px) 330px, 240px"
                className="relative h-auto w-60 lg:w-[330px]"
              />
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
                <Image
                  src={place.flag}
                  alt={`Flag of ${place.country}`}
                  width={128}
                  height={96}
                  unoptimized
                  className="rounded-lg"
                />
                <h3 className="mt-5 text-2xl font-bold tracking-tight">
                  {place.name}
                </h3>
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
