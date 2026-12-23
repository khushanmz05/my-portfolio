import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="grid gap-x-6 gap-y-2 border-b border-line py-5 sm:grid-cols-[220px_1fr_auto] sm:items-baseline">
      <p className="text-sm leading-6 text-mute">
        {project.role}
        <span className="block">{project.year}</span>
      </p>

      <div>
        <h3 className="text-lg font-bold tracking-tight text-ink">
          {project.caseStudy ? (
            <Link
              href={project.caseStudy}
              className="tap transition hover:text-fill"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        <p className="mt-1 text-sm leading-6 text-mute">
          {project.tagline}
        </p>

        <p className="mt-1 text-xs leading-5 text-mute">
          {project.stack.join(", ")}
        </p>
      </div>

      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm sm:justify-end">
        {project.caseStudy && (
          <Link
            href={project.caseStudy}
            className="tap font-medium text-fill transition hover:text-ink"
          >
            Case study
          </Link>
        )}

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="tap text-ink transition hover:text-fill"
          >
            Live
          </a>
        )}

        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="tap text-mute transition hover:text-fill"
          >
            Repository
          </a>
        )}

        {!project.repo && project.repoNote && (
          <span className="text-xs text-mute">{project.repoNote}</span>
        )}
      </div>
    </article>
  );
}
