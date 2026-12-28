import type { Metadata } from "next";
import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import CornerShapes from "@/components/CornerShapes";
import RepairScene, { type RepairKind } from "@/components/scenes/RepairScene";
import { site } from "@/data/site";

const jobs: { kind: RepairKind; title: string; text: string }[] = [
  {
    kind: "computer",
    title: "10 to 20 computers a week",
    text: "I diagnosed and fixed hardware and software problems on client workstations, often with someone waiting.",
  },
  {
    kind: "talk",
    title: "The person waiting",
    text: "I explained each fix in plain language, to people with very different levels of experience.",
  },
  {
    kind: "printer",
    title: "Windows and printers",
    text: "I installed and configured Windows, business software, printers and workstation parts.",
  },
  {
    kind: "network",
    title: "Client networks",
    text: "I traced why connections dropped, then fixed the configuration or the hardware.",
  },
  {
    kind: "camera",
    title: "Security cameras",
    text: "I configured commercial CCTV systems and helped with cabling and connecting devices.",
  },
];

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Six months of IT support in Tete, Mozambique: the job that taught me to debug with someone waiting.",
  alternates: { canonical: "/experience" },
};

export default function Experience() {
  return (
    <>
      <section className="relative">
        <CornerShapes />
        <Container>
          <div className="relative pb-16 pt-24 md:pb-24 lg:pl-[25%] lg:pt-20">
            <h1 className="max-w-3xl wrap-break-word text-5xl font-bold leading-[1.05] tracking-tight xl:text-6xl">
              Six months of fixing things{" "}
              <span className="text-fill">while someone waited</span>
            </h1>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
              <Image
                src="/logos/infotech.jpg"
                alt="Infotech logo"
                width={174}
                height={82}
                className="h-16 w-28 shrink-0 rounded-xl bg-white object-contain p-2"
              />
              <div>
                <h2 className="text-xl font-bold">IT Technician Assistant, intern</h2>
                <p className="mt-1 leading-7 text-mute">
                  Infotech (Papers &amp; Services), Tete, Mozambique
                  <br />
                  July to December 2025
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-card py-16 md:py-20">
        <Container>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">What came in</h2>
          <ul className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
            {jobs.map((job, index) => (
              <li key={job.title} className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <RepairScene kind={job.kind} />
                <h3 className="mt-6 text-2xl font-bold tracking-tight">{job.title}</h3>
                <p className="mt-2 max-w-md leading-7 text-mute">{job.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pt-16 md:pt-20">
        <Container>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">What I kept from it</h2>
          <p className="mt-5 max-w-2xl text-xl leading-9 text-mute">
            Most of the job was diagnosis. I still write software that way: find
            out why it broke, fix that, then explain it so the next person
            understands.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects">See the work</ButtonLink>
            <ButtonLink href={`mailto:${site.email}`} variant="secondary">
              Get in touch
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
