import { test, expect } from "@playwright/test";

test("home Livedrop band links to its case study and the live site", async ({ page }) => {
  await page.goto("/");
  const band = page.locator('[data-band="livedrop"]');
  await expect(band.getByRole("link", { name: "Read how it works" })).toHaveAttribute("href", "/projects/livedrop");
  await expect(band.getByRole("link", { name: "Open the live site" })).toHaveAttribute("href", "https://livedrop.vercel.app");
});

test("raytracer shows a private note and no repository link", async ({ page }) => {
  await page.goto("/projects/raytracer");
  await expect(page.locator("main").getByText("Private repository")).toBeVisible();
  await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
});

for (const route of ["/", "/projects", "/projects/dashboard"]) {
  test(`no removed dashboard domain on ${route}`, async ({ page }) => {
    await page.goto(route);
    expect(await page.content()).not.toContain("gayboyz");
  });
}
