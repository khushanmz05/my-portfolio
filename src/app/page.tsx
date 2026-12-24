import Image from "next/image";
import Link from "next/link";
import BehindTheCommits from "@/components/BehindTheCommits";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import ProjectBand from "@/components/ProjectBand";
import ProjectPile from "@/components/ProjectPile";
import { featuredProjects, getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

const pile = ["livedrop", "shadowlens", "zappy"]
  .map(getProject)
  .filter((project) => project !== undefined);

const linkClasses =
  "tap link-line font-bold transition-colors [--line-color:var(--color-fill)] hover:text-fill";

/** Rebuilds the page at most once a day, which keeps the commit figures current. */
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <section className="pb-14 pt-10 lg:pt-6">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div data-hero>
              <h1 className="wrap-break-word text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
                I build things and find out why they{" "}
                <span className="fix-word">break.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-mute">
                Software engineering student at Epitech Barcelona, building
                full-stack and AI projects and looking for an internship. These
                are real things I&apos;ve made. Pick one up.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
                <ButtonLink href="#work">See my work</ButtonLink>
                <a href={site.cvPath} download className={linkClasses}>
                  Download CV
                </a>
              </div>
            </div>

            <ProjectPile projects={pile} />
          </div>

          <div className="mt-14 flex items-center gap-5">
            <Image
              src="/Image-portrait.jpeg"
              alt="Khushan Kanakrai"
              width={152}
              height={190}
              className="h-19 w-19 shrink-0 rounded-full object-cover object-[45%_22%]"
            />
            <p className="max-w-xl leading-7 text-mute">
              Khushan Kanakrai. From Mozambique, based in Spain, EU passport. Six
              months as an IT technician taught me to debug with someone waiting.
            </p>
          </div>
        </Container>
      </section>

      <div id="work">
        {featuredProjects.map((project, index) => (
          <ProjectBand
            key={project.slug}
            project={project}
            flip={index % 2 === 1}
          />
        ))}
      </div>

      <BehindTheCommits />

      <section className="pt-20 lg:pt-28">
        <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
              {projects.length - featuredProjects.length} more where those came
              from
            </h2>
            <p className="mt-4 text-lg text-mute">
              Games, a Unix shell, an FTP server, a ray tracer.
            </p>
            <div className="mt-7">
              <Link href="/projects" className={linkClasses}>
                Browse all projects
              </Link>
            </div>
          </div>

          <div>
            <ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
