import { test, expect } from "@playwright/test";

test("the commit chart grows in and shows twelve weeks", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("[data-activity]");
  await expect(section.getByRole("heading", { name: "Behind the commits" })).toBeVisible();
  await expect(section).toContainText(/\d+ commits a week/);
  await expect(section).toContainText("including private school projects");
  const chart = section.locator('[data-scene="bars"]');
  await expect(chart.locator("[data-bar]")).toHaveCount(12);
  await expect(chart).toHaveAttribute("data-beat", "0");
  await expect(chart.locator("[data-top]")).toBeHidden();
  await chart.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(chart).toHaveAttribute("data-beat", "done");
  await expect(chart.locator("[data-top]")).toBeVisible();
});

test("says what I'm working on now", async ({ page }) => {
  await page.goto("/");
  const now = page.locator("[data-activity]").getByText("Right now I'm working on");
  await expect(now).toContainText("AREA");
  await expect(now.getByRole("link", { name: "ShadowLens" })).toHaveAttribute("href", "/projects/shadowlens");
});

test("hovering a bar shows that week's number", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("/");
  const bar = page.locator("[data-bar]").nth(2);
  await bar.hover();
  await expect(bar.locator("[data-tip]")).toBeVisible();
  await expect(bar.locator("[data-tip]")).toHaveText(/^\d+ commits?, week of \d+ \w+$/);
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("the chart is already full", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('[data-scene="bars"]')).toHaveAttribute("data-beat", "done");
  });
});
