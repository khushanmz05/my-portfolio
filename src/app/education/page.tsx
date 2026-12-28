import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import CornerShapes from "@/components/CornerShapes";
import { pathProgress, schoolProjectsByYear, schoolYears } from "@/data/education";

const { from, change, to } = schoolYears;
const span = to - from;
const percent = (part: number) => `${(part * 100).toFixed(2)}%`;

const subjects = [
  "Information Technology",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Environmental Management",
  "English",
];

export const metadata: Metadata = {
  title: "Education",
  description:
    "From an IGCSE in Malawi to a software engineering degree at Epitech Barcelona, and the projects I have built there.",
  alternates: { canonical: "/education" },
};

/** Rebuilds the page at most once a day, which keeps the "today" mark moving. */
export const revalidate = 86400;

function SchoolHeading({ logo, name, url, detail }: { logo: string; name: string; url: string; detail: string }) {
  return (
    <div className="flex items-center gap-5">
      <Image
        src={logo}
        alt=""
        width={80}
        height={80}
        className="h-18 w-18 shrink-0 rounded-2xl bg-white object-contain p-2"
      />
      <div>
        <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block min-h-11 py-1 transition hover:text-fill"
          >
            {name}
          </a>
        </h2>
        <p className="text-mute">{detail}</p>
      </div>
    </div>
  );
}

export default function Education() {
  const today = pathProgress(new Date());
  const years = schoolProjectsByYear();

  return (
    <>
      <section className="relative">
        <CornerShapes />
        <Container>
          <div className="relative pb-20 pt-24 md:pb-28 lg:pt-20">
            <h1 className="max-w-3xl wrap-break-word text-5xl font-bold leading-[1.05] tracking-tight lg:ml-[25%] xl:text-6xl">
              From Malawi to{" "}
              <span className="text-fill">software engineering</span> in Barcelona
            </h1>

            <div
              role="img"
              aria-label={`Timeline: Central High in Malawi from ${from} to ${change}, then Epitech Barcelona from ${change} to ${to}.`}
              data-path
              className="mt-24"
            >
              <div className="relative">
                <div className="flex h-14 overflow-hidden rounded-xl bg-line md:h-16">
                  <div className="bg-mute" style={{ width: percent((change - from) / span) }} />
                </div>
                <div
                  className="path-bar absolute inset-y-0 rounded-r-lg bg-fill"
                  style={{
                    left: percent((change - from) / span),
                    width: percent(Math.max(0, today - (change - from) / span)),
                  }}
                />
                <div className="absolute -top-9 bottom-0 w-0.5 bg-ink" style={{ left: percent(today) }}>
                  <span className="absolute -top-1 right-2 font-bold">Today</span>
                </div>
              </div>
              <div
                className="mt-3 grid gap-x-3"
                style={{ gridTemplateColumns: `${change - from}fr ${to - change}fr` }}
              >
                <p className="font-bold">
                  {from}
                  <span className="block font-normal text-mute">Central High, Malawi</span>
                </p>
                <p className="flex justify-between gap-3 font-bold">
                  <span>
                    {change}
                    <span className="block font-normal text-mute">Epitech Barcelona</span>
                  </span>
                  <span>{to}</span>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-card py-16 md:py-20">
        <Container>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <SchoolHeading
                logo="/logos/epitech.png"
                name="Epitech Barcelona"
                url="https://www.epitech.eu"
                detail="Bachelor and Master in Software Engineering, 2024 to 2029"
              />
              <p className="mt-8 max-w-xl text-lg leading-8 text-mute">
                At Epitech you learn by building. The first year was C, memory and a lot of
                debugging. Since then it has been C++, networking and web
                development, and I have moved towards full-stack work and AI.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-tight">What I&apos;ve built there</h3>
              <dl className="mt-5">
                {years.map(({ year, projects }) => (
                  <div key={year} className="grid gap-x-8 border-t border-line py-5 sm:grid-cols-[5rem_1fr]">
                    <dt className="text-2xl font-bold text-fill">{year}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-x-6 gap-y-1 text-lg leading-8">
                        {projects.map((project) => (
                          <li key={project.slug}>
                            {project.caseStudy ? (
                              <Link
                                href={project.caseStudy}
                                className="tap link-line font-bold transition-colors [--line-color:var(--color-fill)] hover:text-fill"
                              >
                                {project.title}
                              </Link>
                            ) : (
                              <span className="text-mute">{project.title}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-line pt-5 text-mute">
                Underlined projects have a write-up.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="pt-16 md:pt-20">
        <Container>
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.15fr]">
            <SchoolHeading
              logo="/logos/chis.jpg"
              name="Central High International School"
              url="https://www.centralhighmw.com"
              detail="IGCSE, Blantyre, Malawi, 2018 to 2024"
            />
            <div>
              <h3 className="text-2xl font-bold tracking-tight">What I studied</h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-lg leading-8 text-mute">
                {subjects.map((subject) => (
                  <li key={subject}>{subject}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
