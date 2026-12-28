import { test, expect } from "@playwright/test";
import { cardsLanded } from "./pile";

test("homepage leads with the headline and the featured work", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("I build things and find out why they break.");
  const bands = await page
    .locator("[data-band]")
    .evaluateAll((els) => els.map((el) => (el as HTMLElement).dataset.band));
  expect(bands).toEqual(["shadowlens", "sensai", "dashboard", "mytorch", "livedrop"]);
});

for (const [slug, colour] of [["zappy", "rgb(59, 90, 16)"], ["sensai", "rgb(15, 31, 26)"]]) {
  test(`${slug} case study opens in its own colour`, async ({ page }) => {
    await page.goto(`/projects/${slug}`);
    await expect(page.locator("[data-case-header]")).toHaveCSS("background-color", colour);
    await expect(page.locator("[data-case-header] h1")).toBeVisible();
  });
}

test("tabbing backwards never hides the focused link under the top bar", async ({ page }) => {
  await page.goto("/");
  await cardsLanded(page);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    [...document.querySelectorAll<HTMLElement>("footer a")].at(-1)!.focus();
  });
  const covered: string[] = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Shift+Tab");
    const focused = await page.evaluate(() => {
      const el = document.activeElement!;
      const bar = document.querySelector("header")!;
      if (bar.contains(el)) return null;
      return {
        text: el.textContent || el.getAttribute("aria-label") || "",
        covered: el.getBoundingClientRect().top < bar.getBoundingClientRect().bottom - 14,
      };
    });
    if (!focused) break;
    if (focused.covered) covered.push(focused.text);
  }
  expect(covered).toEqual([]);
});
