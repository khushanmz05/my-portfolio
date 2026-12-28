import { test, expect } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/about"));

test("introduces Khushan beside the cut-out photo", async ({ page }, info) => {
  const heading = page.locator("h1");
  await expect(heading).toHaveText("Hello, I’m Khushan Kanakrai");
  const photo = page.getByRole("img", { name: "Khushan Kanakrai", exact: true });
  await expect(photo).toHaveJSProperty("complete", true);
  expect(await photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  const [text, picture] = [(await heading.boundingBox())!, (await photo.boundingBox())!];
  if (info.project.name === "desktop")
    expect(picture.x + picture.width).toBeLessThanOrEqual(text.x);
  else expect(text.y + text.height).toBeLessThanOrEqual(picture.y);
});

test("offers every way to get in touch", async ({ page }) => {
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: "Get in touch" })).toHaveAttribute("href", /^mailto:/);
  for (const name of ["GitHub", "LinkedIn"])
    await expect(main.getByRole("link", { name })).toHaveAttribute("href", /^https:/);
});

test("shows the flag of each place, in order", async ({ page }) => {
  const flags = page.getByRole("img", { name: /^Flag of/ });
  expect(await flags.evaluateAll((all) => all.map((img) => (img as HTMLImageElement).alt))).toEqual([
    "Flag of Mozambique",
    "Flag of Malawi",
    "Flag of Spain",
  ]);
  for (const flag of await flags.all()) {
    await flag.scrollIntoViewIfNeeded();
    await expect.poll(() => flag.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test("the top bar lets the corner shape through only at the top", async ({ page }) => {
  const bar = page.locator("header.top-bar");
  await expect(bar).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.mouse.wheel(0, 500);
  await expect(bar).toHaveCSS("background-color", "rgb(12, 47, 51)");
});
