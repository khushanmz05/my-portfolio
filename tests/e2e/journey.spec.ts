import { test, expect } from "@playwright/test";

test("Experience shows each kind of repair, and they all end up fixed", async ({ page }) => {
  await page.goto("/experience");
  const scenes = page.locator('[data-scene="repair"]');
  await expect(scenes).toHaveCount(5);
  for (const scene of await scenes.all()) {
    await scene.scrollIntoViewIfNeeded();
    await expect(scene).toHaveAttribute("data-beat", "done");
    await expect(scene.locator("[data-fault]").or(scene.locator("[data-fix]")).first()).toBeAttached();
    await expect(scene.locator("[data-fix]")).toHaveCSS("opacity", "1");
  }
});

test("Education marks today between Epitech's start and end", async ({ page }) => {
  await page.goto("/education");
  const path = page.locator("[data-path]");
  const [track, today] = [
    (await path.locator("> div").first().boundingBox())!,
    (await path.getByText("Today").locator("..").boundingBox())!,
  ];
  const at = (today.x - track.x) / track.width;
  expect(at).toBeGreaterThan(6 / 11);
  expect(at).toBeLessThan(1);
});

test("Education links to the write-ups of projects made there", async ({ page }) => {
  await page.goto("/education");
  await page.locator("main").getByRole("link", { name: "Zappy" }).click();
  await expect(page).toHaveURL(/\/projects\/zappy$/);
});
