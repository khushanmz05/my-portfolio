import ChessScene from "@/components/scenes/ChessScene";
import PictureFrame from "@/components/scenes/PictureFrame";
import TerminalScene from "@/components/scenes/TerminalScene";
import type { Project } from "@/data/projects";

type ProjectVisualProps = {
  project: Project;
  /** "frame" always fills a 16:9 box; "natural" lets drawings keep their own height. */
  fit: "natural" | "frame";
  /** Plays the project's scene once when it scrolls into view. */
  play?: boolean;
  priority?: boolean;
};

export default function ProjectVisual({
  project,
  fit,
  play = false,
  priority = false,
}: ProjectVisualProps) {
  if (project.image) {
    return (
      <PictureFrame
        src={project.image}
        alt={`${project.title} screenshot`}
        priority={priority}
        scene={play ? project.scene : undefined}
      />
    );
  }

  if (!project.cover) return null;

  const framed = fit === "frame";
  const accuracy = project.metrics?.[0];
  const drawing =
    project.cover === "terminal" ? (
      <TerminalScene still={!play} />
    ) : (
      <ChessScene
        still={!play}
        caption={
          framed || !accuracy ? undefined : `${accuracy.value} ${accuracy.label}`
        }
        className={framed ? "h-full" : "mx-auto w-full max-w-[440px]"}
      />
    );

  return framed ? (
    <div className="flex aspect-video w-full items-center justify-center">
      {drawing}
    </div>
  ) : (
    drawing
  );
}
