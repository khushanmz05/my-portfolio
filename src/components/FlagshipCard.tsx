import type { CSSProperties } from "react";
import ProjectVisual from "@/components/ProjectVisual";
import ThemedLink from "@/components/ThemedLink";
import { metricsSentence, themeVars, type Project } from "@/data/projects";

export default function FlagshipCard({ project }: { project: Project }) {
  return (
    <article
      style={themeVars(project) as CSSProperties}
      className="themed grid items-center gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12"
    >
      <ProjectVisual project={project} fit="natural" />

      <div>
        <p className="leading-6">
          {project.role}, {project.year}
        </p>

        <h3 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          {project.title}
        </h3>

        <p className="mt-4 text-xl font-bold leading-8">{project.tagline}</p>

        <p className="mt-4 leading-7">{project.description}</p>

        {project.metrics && project.metrics.length > 0 && (
          <p className="mt-4 leading-7">{metricsSentence(project.metrics)}</p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-6">
          {project.caseStudy && (
            <ThemedLink href={project.caseStudy}>Read the case study</ThemedLink>
          )}
          {project.live && (
            <ThemedLink href={project.live} external>
              Live site
            </ThemedLink>
          )}
          {project.repo && (
            <ThemedLink href={project.repo} external>
              Repository
            </ThemedLink>
          )}
        </div>
      </div>
    </article>
  );
}
