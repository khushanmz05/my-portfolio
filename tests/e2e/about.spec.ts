import { test, expect } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/about"));

test("introduces Khushan beside the map", async ({ page }, info) => {
  const heading = page.locator("h1");
  await expect(heading).toHaveText("Hello, I’m Khushan Kanakrai");
  const [text, map] = [
    (await heading.boundingBox())!,
    (await page.getByRole("img", { name: /^Map of where I have lived/ }).boundingBox())!,
  ];
  if (info.project.name === "desktop") expect(map.x + map.width).toBeLessThanOrEqual(text.x);
  else expect(text.y + text.height).toBeLessThanOrEqual(map.y);
});

test("offers every way to get in touch", async ({ page }) => {
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: "Get in touch" })).toHaveAttribute("href", /^mailto:/);
  for (const name of ["GitHub", "LinkedIn"])
    await expect(main.getByRole("link", { name })).toHaveAttribute("href", /^https:/);
});

test("the map flags every country and names each stop", async ({ page, request }) => {
  const map = page.locator("[data-journey]");
  const flags = await map
    .locator("image")
    .evaluateAll((all) => all.map((image) => image.getAttribute("href")!));
  expect(flags).toEqual(["/flags/mz.svg", "/flags/mw.svg", "/flags/es.svg"]);
  for (const flag of flags) expect((await request.get(flag)).ok(), flag).toBe(true);
  await expect(map.locator("text")).toHaveText(["Mozambique", "Malawi", "Barcelona"]);
});

test("the route draws itself and ends up complete", async ({ page }) => {
  const routes = page.locator("[data-journey] .route");
  await expect(routes).toHaveCount(3);
  for (const route of await routes.all()) {
    expect(await route.evaluate((el) => getComputedStyle(el).animationName)).toBe("route");
    await expect(route).toHaveCSS("stroke-dashoffset", "0px");
  }
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("the map is complete straight away", async ({ page }) => {
    const moving = await page
      .locator("[data-journey] :is(.route, .lens)")
      .evaluateAll((all) => all.filter((el) => getComputedStyle(el).animationName !== "none").length);
    expect(moving).toBe(0);
  });
});

test("the top bar lets the corner shape through only at the top", async ({ page }) => {
  const bar = page.locator("header.top-bar");
  await expect(bar).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.mouse.wheel(0, 500);
  await expect(bar).toHaveCSS("background-color", "rgb(12, 47, 51)");
});
