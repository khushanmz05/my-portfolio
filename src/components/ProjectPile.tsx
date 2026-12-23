import ThrowCard from "@/components/motion/ThrowCard";
import ProjectVisual from "@/components/ProjectVisual";
import { primaryLink, type Project } from "@/data/projects";

// Back to front. Percentages keep the pile's shape at every screen width.
const positions = [
  { tilt: 5, className: "left-[20%] top-0 w-[78%] rotate-[5deg]" },
  { tilt: -6, className: "left-0 top-[27%] w-[76%] -rotate-6" },
  { tilt: 3, className: "left-[25%] top-[54%] w-[74%] rotate-3" },
];

export default function ProjectPile({ projects }: { projects: Project[] }) {
  return (
    <div data-pile className="relative isolate aspect-[640/590] w-full">
      {projects.slice(0, positions.length).map((project, index) => {
        const link = primaryLink(project);
        if (!link) return null;

        return (
          <ThrowCard
            key={project.slug}
            href={link.href}
            external={link.external}
            label={`${project.title}: ${link.label}`}
            delay={150 + index * 170}
            {...positions[index]}
          >
            <ProjectVisual project={project} fit="frame" priority />
          </ThrowCard>
        );
      })}
    </div>
  );
}
