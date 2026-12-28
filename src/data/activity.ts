const WEEKS = 12;
const DAY = 86_400_000;
const THIS_SITE = "khushanmz05/my-portfolio";
const dayNames = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
];

export type Commit = {
  commit: { message: string; author: { date: string } };
  repository: { full_name: string };
};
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

  // School projects often have a second, public copy. The same commit can get a
  // new id there, but it keeps its date and message.
  const dates = new Map(
    commits
      .filter(({ repository }) => repository.full_name !== THIS_SITE)
      .map(({ commit: { author, message } }) => [
        `${Date.parse(author.date)} ${message.split("\n")[0]}`,
        author.date,
      ]),
  );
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
