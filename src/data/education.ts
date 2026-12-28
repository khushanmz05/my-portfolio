import { projects, type Project } from "@/data/projects";

export const schoolYears = { from: 2018, change: 2024, to: 2029 } as const;

/** How far along the whole path a date is, from 0 to 1. */
export function pathProgress(date: Date) {
  const year = date.getUTCFullYear();
  const start = Date.UTC(year, 0);
  const part = (date.getTime() - start) / (Date.UTC(year + 1, 0) - start);
  const { from, to } = schoolYears;
  return Math.min(1, Math.max(0, (year + part - from) / (to - from)));
}

/** Projects made at Epitech, newest year first. */
export function schoolProjectsByYear(): { year: string; projects: Project[] }[] {
  const made = projects.filter((project) => project.school);
  return [...new Set(made.map((project) => project.year))]
    .sort()
    .reverse()
    .map((year) => ({ year, projects: made.filter((project) => project.year === year) }));
}
