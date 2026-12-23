import { socials } from "@/data/site";
import snapshot from "@/data/activity-snapshot.json";

const WEEKS = 12;
const DAY = 86_400_000;
const PER_PAGE = 100;
/** GitHub's search never returns more than 1,000 results. */
const MAX_PAGES = 10;
const dayNames = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
];

type Commit = { sha: string; commit: { author: { date: string } } };
type Period = { from: string; to: string };

export type Activity = Period & {
  /** Commits in each week, oldest first. */
  weeks: number[];
  busiest: string;
  quietest: string;
};

const isoDay = (time: number) => new Date(time).toISOString().slice(0, 10);

/** The twelve complete Monday-to-Sunday weeks before `now`. */
export function windowBefore(now: Date): Period {
  const today = Date.parse(isoDay(now.getTime()));
  const monday = today - ((now.getUTCDay() + 6) % 7) * DAY;
  return { from: isoDay(monday - WEEKS * 7 * DAY), to: isoDay(monday - DAY) };
}

export function summarise(commits: Commit[], period: Period): Activity {
  const weeks = Array<number>(WEEKS).fill(0);
  const days = Array<number>(7).fill(0);
  const start = Date.parse(period.from);

  // Forks and mirrors list the same commit more than once.
  const dates = new Map(commits.map((c) => [c.sha, c.commit.author.date]));
  for (const date of dates.values()) {
    // The written date keeps the day it was for me, whatever the time zone.
    const day = (Date.parse(date.slice(0, 10)) - start) / DAY;
    if (day < 0 || day >= WEEKS * 7) continue;
    weeks[Math.floor(day / 7)]++;
    days[day % 7]++;
  }

  return {
    ...period,
    weeks,
    busiest: dayNames[days.indexOf(Math.max(...days))],
    quietest: dayNames[days.indexOf(Math.min(...days))],
  };
}

async function fetchCommits({ from, to }: Period) {
  const login = new URL(socials[0].href).pathname.slice(1);
  const commits: Commit[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const response = await fetch(
      `https://api.github.com/search/commits?q=author:${login}+author-date:${from}..${to}&sort=author-date&per_page=${PER_PAGE}&page=${page}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    const result = await response.json();
    if (result.incomplete_results) throw new Error("GitHub sent a partial answer");
    commits.push(...result.items);
    if (commits.length >= result.total_count || result.items.length === 0) break;
  }
  return commits;
}

/** Public commits from GitHub, or the saved figures when it can't be reached. */
export async function getActivity(now = new Date()): Promise<Activity> {
  try {
    const period = windowBefore(now);
    return summarise(await fetchCommits(period), period);
  } catch {
    return snapshot;
  }
}
