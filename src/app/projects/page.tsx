import type { Metadata } from "next";
import Container from "@/components/Container";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { categories, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack products, AI systems and the occasional low-level detour, most of it started as an Epitech brief.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <Container className="pt-12 md:pt-16">
      <header className="max-w-3xl">
        <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
          Projects
        </h1>

        <p className="mt-5 max-w-[50ch] text-base leading-7 text-mute md:text-lg">
          Full-stack products, AI systems and the occasional low-level
          detour. Most of this work started as an Epitech brief; the
          strongest pieces grew into something I kept building after the
          deadline.
        </p>

        <p className="mt-6 text-sm text-mute">
          {projects.length} projects across {categories.length - 1}{" "}
          disciplines since 2024.
        </p>
      </header>

      <ProjectsExplorer />
    </Container>
  );
}
