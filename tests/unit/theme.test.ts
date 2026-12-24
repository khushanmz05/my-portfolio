import { existsSync, readdirSync, readFileSync } from "node:fs";
import { featuredProjects, projects, themeVars, type Project } from "@/data/projects";

const css = readFileSync("src/app/globals.css", "utf8");

function token(name: string) {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})\\b`, "i"));
  if (!match) throw new Error(`--color-${name} is not defined in globals.css`);
  return match[1];
}

// WCAG 2 relative luminance and contrast ratio.
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test.each([
  ["ink", "bg"], ["ink", "card"], ["mute", "bg"], ["mute", "card"],
  ["fill", "bg"], ["fill", "card"], ["on-fill", "fill"], ["on-fill", "ink"],
  ["term-ink", "term"], ["term-accent", "term"],
  ["board-piece", "board-dark"], ["board-piece", "board-light"],
])("%s on %s reaches 4.5:1", (fg, bg) => {
  expect(contrast(token(fg), token(bg))).toBeGreaterThanOrEqual(4.5);
});

test("project themes reach 4.5:1", () => {
  const themed = projects.filter((p) => p.theme);
  expect(themed.map((p) => p.slug).sort()).toEqual([
    "dashboard", "livedrop", "mytorch", "raytracer", "sensai", "shadowlens", "zappy",
  ]);
  for (const p of themed)
    expect(contrast(p.theme!.ink, p.theme!.bg), p.slug).toBeGreaterThanOrEqual(4.5);
});

test("a project without a theme uses site colours", () => {
  expect(themeVars({} as Project)).toEqual({
    "--p-bg": "var(--color-card)",
    "--p-ink": "var(--color-ink)",
  });
});

test("every featured project has a pitch and a picture", () => {
  for (const p of featuredProjects) {
    expect(p.pitch, p.slug).toBeTruthy();
    expect(p.image ?? p.cover, p.slug).toBeTruthy();
  }
});

test("project images exist", () => {
  for (const p of projects.filter((p) => p.image))
    expect(existsSync(`public${p.image}`), p.image).toBe(true);
});

test("no raw colours outside the theme", () => {
  // The social image renders outside the page, where theme variables don't exist.
  const files = ["src/components", "src/app"].flatMap((folder) =>
    (readdirSync(folder, { recursive: true }) as string[])
      .filter((name) => name.endsWith(".tsx") && !name.includes("opengraph-image"))
      .map((name) => `${folder}/${name}`),
  );
  const found = files.flatMap((file) =>
    readFileSync(file, "utf8")
      .split("\n")
      .filter((line) => /#[0-9a-f]{6}\b|rgba\(/i.test(line) && !line.includes("themeColor"))
      .map((line) => `${file}: ${line.trim()}`),
  );
  expect(found).toEqual([]);
});
