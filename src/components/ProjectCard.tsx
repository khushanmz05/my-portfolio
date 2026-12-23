import type { CSSProperties } from "react";
import ProjectVisual from "@/components/ProjectVisual";
import ThemedLink from "@/components/ThemedLink";
import { themeVars, type Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      style={themeVars(project) as CSSProperties}
      className="themed flex h-full flex-col rounded-3xl p-5 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 sm:p-6"
    >
      <ProjectVisual project={project} fit="frame" />

      <div className="flex flex-1 flex-col pt-6">
        <p className="text-sm leading-6">
          {project.categories[0]}, {project.role}, {project.year}
        </p>

        <h3 className="mt-1 text-3xl font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 font-bold">{project.tagline}</p>
        <p className="mt-3 leading-7">{project.description}</p>
        <p className="mt-4 text-sm leading-6">{project.stack.join(", ")}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-6 pt-8">
          {project.caseStudy && (
            <ThemedLink href={project.caseStudy}>Read case study</ThemedLink>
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
          {!project.repo && project.repoNote && (
            <span className="text-sm">{project.repoNote}</span>
          )}
        </div>
      </div>
    </article>
  );
}
