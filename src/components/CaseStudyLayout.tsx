import type { CSSProperties } from "react";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import ProjectVisual from "@/components/ProjectVisual";
import ThemedLink from "@/components/ThemedLink";
import { metricsSentence, themeVars, type Project } from "@/data/projects";
import type { CaseStudyFocus, CaseStudySection } from "@/data/case-studies";

type CaseStudyLayoutProps = {
  project: Project;
  label: string;
  summary: string;
  sections: CaseStudySection[];
  focus: CaseStudyFocus[];
};

export default function CaseStudyLayout({
  project,
  label,
  summary,
  sections,
  focus,
}: CaseStudyLayoutProps) {
  return (
    <article>
      <header
        data-case-header
        style={themeVars(project) as CSSProperties}
        className="themed pb-14 pt-10 lg:pb-20"
      >
        <Container>
          <ThemedLink href="/projects">Back to projects</ThemedLink>

          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p>{label}</p>

              <h1 className="mt-2 text-5xl font-bold tracking-tight md:text-7xl">
                {project.title}
              </h1>

              <p className="mt-5 text-lg leading-8 md:text-xl">{summary}</p>

              {project.metrics && project.metrics.length > 0 && (
                <p className="mt-4 leading-7">
                  {metricsSentence(project.metrics)}
                </p>
              )}

              <p className="mt-4 leading-7">{project.stack.join(", ")}</p>

              {(project.live || project.repo) && (
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
                  {project.live && (
                    <ButtonLink href={project.live} variant="project" external>
                      View live site
                    </ButtonLink>
                  )}
  
                  {project.repo &&
                    (project.live ? (
                      <ThemedLink href={project.repo} external>
                        View repository
                      </ThemedLink>
                    ) : (
                      <ButtonLink href={project.repo} variant="project" external>
                        View repository
                      </ButtonLink>
                    ))}
                </div>
              )}

              {!project.repo && project.repoNote && (
                <p className="mt-4 text-sm">{project.repoNote}</p>
              )}
            </div>

            <ProjectVisual project={project} fit="natural" play priority />
          </div>
        </Container>
      </header>

      <Container>
        <section className="mt-16 grid gap-x-10 gap-y-12 lg:grid-cols-2">
          {sections.map((section) => (
            <div
              key={section.title}
              className={`border-t border-line pt-6 ${
                section.wide ? "lg:col-span-2" : ""
              }`}
            >
              <p className="text-sm text-mute">{section.label}</p>
              <h2 className="mt-2 text-2xl font-bold">{section.title}</h2>

              {section.body && (
                <p className="mt-4 max-w-[70ch] leading-7 text-mute">
                  {section.body}
                </p>
              )}

              {section.bullets && (
                <ul className="mt-5 max-w-[70ch] space-y-3 text-sm leading-6 text-mute md:text-base">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fill" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <section className="mt-16 border-t border-line pt-8">
          <p className="text-sm text-mute">Technical focus</p>

          <div className="mt-5 grid gap-8 md:grid-cols-3">
            {focus.map((item) => (
              <div key={item.title}>
                <h2 className="text-lg font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-mute">{item.body}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </article>
  );
}
