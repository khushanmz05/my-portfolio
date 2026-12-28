import { pathProgress, schoolProjectsByYear } from "@/data/education";
import { projects } from "@/data/projects";

test("progress runs from 2018 to 2029 and stays in range", () => {
  expect(pathProgress(new Date("2018-01-01T00:00:00Z"))).toBe(0);
  expect(pathProgress(new Date("2024-01-01T00:00:00Z"))).toBeCloseTo(6 / 11);
  expect(pathProgress(new Date("2026-07-02T12:00:00Z"))).toBeCloseTo(8.5 / 11, 3);
  expect(pathProgress(new Date("2035-01-01T00:00:00Z"))).toBe(1);
});

test("every Epitech project is listed once, newest year first", () => {
  const years = schoolProjectsByYear();
  expect(years.map((y) => y.year)).toEqual(["2026", "2025", "2024"]);
  expect(years.flatMap((y) => y.projects.map((p) => p.slug)).sort()).toEqual(
    projects.filter((p) => p.school).map((p) => p.slug).sort(),
  );
});
