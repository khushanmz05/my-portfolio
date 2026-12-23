import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="pt-12 md:pt-16">
      <div className="max-w-xl">
        <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
          Page not found
        </h1>
        <p className="mt-5 text-base leading-7 text-mute">
          That page doesn&apos;t exist, or it has moved.
        </p>
        <Link
          href="/projects"
          className="tap mt-8 inline-flex text-sm font-medium text-fill transition hover:text-ink"
        >
          See all projects
        </Link>
      </div>
    </Container>
  );
}
