import {
  projects,
  featuredProjects,
  categories,
  getProject,
  primaryLink,
} from "@/data/projects";

test("slugs are unique", () => {
  expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
});

test("featured resolves to 5 projects, shadowlens first", () => {
  expect(featuredProjects.map((p) => p.slug)).toEqual([
    "shadowlens",
    "sensai",
    "dashboard",
    "mytorch",
    "livedrop",
  ]);
});

test("every project category is a declared filter", () => {
  for (const p of projects)
    for (const c of p.categories) expect(categories).toContain(c);
});

test("every image path starts with /", () => {
  for (const p of projects)
    if (p.image) expect(p.image.startsWith("/")).toBe(true);
});

test("dashboard has no live link", () => {
  expect(getProject("dashboard")!.live).toBeUndefined();
});

test("primaryLink prefers case study", () => {
  expect(primaryLink(getProject("sensai")!)).toEqual({
    href: "/projects/sensai",
    label: "Read how it works",
    external: false,
  });
});

test("primaryLink falls back to live", () => {
  const project = { ...getProject("livedrop")!, caseStudy: undefined };
  expect(primaryLink(project)?.label).toBe("Open the live site");
});

test("primaryLink falls back to repo", () => {
  expect(primaryLink(getProject("mypgp")!)).toEqual({
    href: "https://github.com/khushanmz05/MyPGP",
    label: "Repository",
    external: true,
  });
});

test("primaryLink is null with nothing to link", () => {
  expect(primaryLink(getProject("arcade")!)).toBeNull();
});

test("wolf3d uses its screenshot", () => {
  expect(getProject("wolf3d")!.image).toBe("/wolf3db.jpg");
});

test("raytracer says its repository is private instead of linking to a 404", () => {
  const project = getProject("raytracer")!;
  expect(project.repo).toBeUndefined();
  expect(project.repoNote).toBe("Private repository");
});

test("every featured project has a case study", () => {
  for (const p of featuredProjects) expect(p.caseStudy, p.slug).toBeTruthy();
});
