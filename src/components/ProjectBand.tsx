import type { CSSProperties } from "react";
import ProjectVisual from "@/components/ProjectVisual";
import ThemedLink from "@/components/ThemedLink";
import { primaryLink, themeVars, type Project } from "@/data/projects";

type ProjectBandProps = {
  project: Project;
  /** Puts the picture on the left on wide screens. Text always comes first on phones. */
  flip: boolean;
};

export default function ProjectBand({ project, flip }: ProjectBandProps) {
  const link = primaryLink(project);

  return (
    <section
      data-band={project.slug}
      style={themeVars(project) as CSSProperties}
      className="themed px-6 py-16 md:px-10 lg:py-20"
    >
      <div
        className={`mx-auto grid max-w-7xl gap-10 lg:min-h-[400px] lg:items-center lg:gap-16 ${
          flip ? "lg:grid-cols-[1.4fr_1fr]" : "lg:grid-cols-[1fr_1.4fr]"
        }`}
      >
        <div className={flip ? "lg:order-2" : ""}>
          <h2 className="text-5xl font-bold tracking-tight lg:text-6xl">
            {project.title}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-8">{project.pitch}</p>

          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-6">
            {link && (
              <ThemedLink href={link.href} external={link.external}>
                {link.label}
              </ThemedLink>
            )}
            {project.live && project.live !== link?.href && (
              <ThemedLink href={project.live} external>
                Open the live site
              </ThemedLink>
            )}
            {project.repo && project.repo !== link?.href && (
              <ThemedLink href={project.repo} external>
                Repository
              </ThemedLink>
            )}
          </div>
        </div>

        <ProjectVisual project={project} fit="natural" play />
      </div>
    </section>
  );
}
