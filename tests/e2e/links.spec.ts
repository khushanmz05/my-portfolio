import { test, expect } from "@playwright/test";

test("home Livedrop band links to the live site", async ({ page }) => {
  await page.goto("/");
  const row = page.locator('[data-band="livedrop"] a').first();
  await expect(row).toHaveAttribute("href", "https://livedrop.vercel.app");
  await expect(row).toHaveText("Open the live site");
});

for (const route of ["/", "/projects", "/projects/dashboard"]) {
  test(`no removed dashboard domain on ${route}`, async ({ page }) => {
    await page.goto(route);
    expect(await page.content()).not.toContain("gayboyz");
  });
}
