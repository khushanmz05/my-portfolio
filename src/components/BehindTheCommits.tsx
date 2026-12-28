import Link from "next/link";
import Container from "@/components/Container";
import CommitBars from "@/components/scenes/CommitBars";
import snapshot from "@/data/activity-snapshot.json";

/** A slow spell says nothing useful, so below this the chart is left out. */
const WORTH_SHOWING = 5;
const DAY = 86_400_000;

const formatDay = (time: number, year = false) =>
  new Date(time).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    ...(year ? { year: "numeric" } : {}),
  });

export default function BehindTheCommits() {
  const { from, to, weeks, busiest, quietest } = snapshot;
  const perWeek = Math.round(weeks.reduce((a, b) => a + b, 0) / weeks.length);
  const start = Date.parse(from);
  const bars = weeks.map((count, index) => ({
    count,
    label: formatDay(start + index * 7 * DAY),
  }));

  return (
    <section data-activity className="pt-20 lg:pt-28">
      <Container>
        <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Behind the commits
        </h2>
        <p className="mt-4 text-lg text-mute">
          Right now I&apos;m working on AREA, an Epitech project, and{" "}
          <Link
            href="/projects/shadowlens"
            className="tap link-line font-bold text-ink transition-colors [--line-color:var(--color-fill)] hover:text-fill"
          >
            ShadowLens
          </Link>
          .
        </p>

        {perWeek >= WORTH_SHOWING && (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-2xl font-bold">{perWeek} commits a week</p>
              <p className="mt-3 max-w-md leading-7 text-mute">
                That&apos;s my average on GitHub over the 12 weeks to{" "}
                {formatDay(Date.parse(to), true)}, including private school
                projects. {busiest}s are my busiest day.{" "}
                {quietest}s are my quietest.
              </p>
            </div>

            <div>
              <CommitBars bars={bars} />
              <div className="mt-2 flex justify-between text-sm text-mute">
                <span>Week of {bars[0].label}</span>
                <span>{bars[bars.length - 1].label}</span>
              </div>
              <ul className="sr-only">
                {bars.map((bar) => (
                  <li key={bar.label}>
                    Week of {bar.label}: {bar.count}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-14 grid gap-10 border-t border-line pt-8 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-sm text-mute">17 June 2025</p>
            <blockquote className="mt-2 text-xl font-bold leading-8">
              “fixed errors in the code for deployment 6.0 💀”
            </blockquote>
            <p className="mt-2 leading-7 text-mute">
              It took seven commits like this one to get Livedrop deployed.
            </p>
          </div>

          <div>
            <p className="text-sm text-mute">Lines of code</p>
            <p className="mt-2 text-xl font-bold leading-8">
              The first 33,107 lines added to this site
            </p>
            <p className="mt-2 leading-7 text-mute">
              22,882 of them were package-lock.json.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
