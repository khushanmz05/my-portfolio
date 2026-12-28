// Counts my commits for the homepage chart, private school projects included.
// Run `npm run activity`. It uses the GitHub CLI's sign-in on this computer and
// saves weekly totals only: no repository names, messages or keys.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { summarise, windowBefore } from "../src/data/activity.ts";

const PER_PAGE = 100;
/** GitHub's search never returns more than this. */
const MOST = 1000;
const file = new URL("../src/data/activity-snapshot.json", import.meta.url);

const gh = (path) =>
  JSON.parse(execFileSync("gh", ["api", path], { encoding: "utf8", maxBuffer: 1e8 }));

const period = windowBefore(new Date());
const { login } = gh("user");
const commits = [];
let total;
do {
  const page = commits.length / PER_PAGE + 1;
  const result = gh(
    `search/commits?q=author:${login}+author-date:${period.from}..${period.to}&sort=author-date&per_page=${PER_PAGE}&page=${page}`,
  );
  total = result.total_count;
  if (result.incomplete_results) throw new Error("GitHub sent a partial answer. Try again in a minute.");
  if (total > MOST) throw new Error(`GitHub only lists ${MOST} of ${total} commits, so the count would be wrong.`);
  if (result.items.length === 0) break;
  commits.push(...result.items);
} while (commits.length < total);

if (!commits.some(({ repository }) => repository.private))
  throw new Error("No private commits found. Check `gh auth status`: the sign-in needs the repo scope.");

const activity = summarise(commits, period);
writeFileSync(file, `${JSON.stringify(activity, null, 2)}\n`);

const sum = activity.weeks.reduce((a, b) => a + b, 0);
console.log(`${sum} commits from ${period.from} to ${period.to}, about ${Math.round(sum / activity.weeks.length)} a week.`);
console.log(`By week: ${activity.weeks.join(", ")}`);
