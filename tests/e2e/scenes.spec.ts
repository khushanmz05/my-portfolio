import { test, expect, type Page } from "@playwright/test";
import { cardsLanded } from "./pile";

const scene = (page: Page, slug: string) => page.locator(`[data-band="${slug}"] [data-scene]`);

/** Jumps straight to a band, the way a fast scroll does. */
const show = (page: Page, slug: string) =>
  page
    .locator(`[data-band="${slug}"]`)
    .evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));

/**
 * Notes every text the element shows from now on. Some are only on screen
 * briefly, so looking for them from outside can miss one on a busy machine.
 */
async function record(page: Page, slug: string, selector: string) {
  await scene(page, slug).evaluate((el, selector) => {
    const shown: string[] = [];
    Object.assign(window, { shown });
    new MutationObserver(() => {
      const text = el.querySelector(selector)?.textContent;
      if (text && text !== shown.at(-1)) shown.push(text);
    }).observe(el, { attributes: true, childList: true, characterData: true, subtree: true });
  }, selector);
  return () => page.evaluate(() => (window as unknown as { shown: string[] }).shown);
}

const animationOn = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => getComputedStyle(el).animationName);

test("the headline word and the pile move on arrival", async ({ page }) => {
  await page.goto("/");
  expect(await animationOn(page, "h1 .fix-word")).toBe("fix-word");
  expect(await animationOn(page, "[data-pile] a")).toBe("deal");
});

test("Sensai types its conversation, then stays finished", async ({ page }) => {
  await page.goto("/");
  await expect(scene(page, "sensai")).toHaveAttribute("data-beat", "0");
  await show(page, "sensai");
  await expect(scene(page, "sensai")).toHaveAttribute("data-beat", /^[1-9]\d?$/);
  await expect(scene(page, "sensai")).toHaveAttribute("data-beat", "done", { timeout: 8000 });
  await expect(scene(page, "sensai").getByText("Python, SQLite, FastAPI")).toBeVisible();
});

test("MyTorch plays its game to checkmate", async ({ page }) => {
  await page.goto("/");
  await expect(scene(page, "mytorch")).toHaveAttribute("data-beat", "0");
  const verdicts = await record(page, "mytorch", "[data-verdict]");
  await show(page, "mytorch");
  const verdict = scene(page, "mytorch").locator("[data-verdict]");
  await expect(verdict).toHaveText("Checkmate");
  expect((await verdicts()).slice(-3)).toEqual(["Check", "Nothing", "Checkmate"]);
});

test("Dashboard's halves join into one picture", async ({ page }) => {
  await page.goto("/");
  await expect(scene(page, "dashboard").locator("img")).toHaveCount(2);
  await show(page, "dashboard");
  await expect(scene(page, "dashboard")).toHaveAttribute("data-beat", "done");
  await expect(scene(page, "dashboard").locator("img")).toHaveCount(1);
});

test("Livedrop counts down, then drops", async ({ page }) => {
  await page.goto("/");
  await expect(scene(page, "livedrop")).toHaveAttribute("data-beat", "0");
  const countdown = await record(page, "livedrop", "[data-count]");
  await show(page, "livedrop");
  await expect(scene(page, "livedrop")).toHaveAttribute("data-beat", "done");
  expect(await countdown()).toEqual(["3", "2", "1"]);
  await expect(scene(page, "livedrop").locator("img")).toHaveCSS("opacity", "1");
});

test("the raytracer picture renders line by line", async ({ page }) => {
  // Short enough that the picture can't start before the test is watching.
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 260 });
  await page.goto("/projects/raytracer");
  const picture = page.locator("[data-case-header] [data-scene]");
  const rendering = page.waitForSelector('[data-scene="render"][data-beat="1"]');
  await picture.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await rendering;
  await expect(picture).toHaveAttribute("data-beat", "done");
});

test("the top bar takes the colour of the project beneath it", async ({ page }) => {
  await page.goto("/");
  const bar = page.locator("header");
  await expect(bar).toHaveCSS("background-color", "rgb(12, 47, 51)");
  await page
    .locator('[data-band="livedrop"]')
    .evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await page.mouse.wheel(0, 200);
  await expect(bar).toHaveCSS("background-color", "rgb(209, 26, 110)");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(bar).toHaveCSS("background-color", "rgb(12, 47, 51)");
});

test("filtered projects slide in", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Systems" }).click();
  expect(await animationOn(page, "section[aria-labelledby=filtered-projects] .motion-rise")).toBe("rise");
});

test("a card picked up many times still passes under the top bar", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const onTop = await page.locator("[data-pile] a").first().evaluate((card) => {
    (card as HTMLElement).style.zIndex = "999";
    scrollTo({ top: card.getBoundingClientRect().top + scrollY - 10, behavior: "instant" });
    const box = card.getBoundingClientRect();
    return document.elementFromPoint(box.left + box.width / 2, 40)?.closest("header") !== null;
  });
  expect(onTop).toBe(true);
});

test.describe("project pile", () => {
  test.beforeEach(async ({ page }, info) => {
    test.skip(info.project.name !== "desktop");
    await page.goto("/");
    await cardsLanded(page);
  });

  const zappy = (page: Page) => page.locator('[data-pile] a[href="/projects/zappy"]');

  test("a dragged card moves and does not open", async ({ page }) => {
    const before = (await zappy(page).boundingBox())!;
    const [x, y] = [before.x + before.width / 2, before.y + before.height / 2];
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 150, y - 60, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(700);
    const after = (await zappy(page).boundingBox())!;
    expect(after.x).toBeLessThan(before.x - 80);
    await expect(page).toHaveURL(/\/$/);
  });

  test("a hard throw keeps the card on screen", async ({ page }) => {
    const box = (await zappy(page).boundingBox())!;
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 400, y - 500, { steps: 3 });
    await page.mouse.up();
    await page.waitForTimeout(700);
    const after = (await zappy(page).boundingBox())!;
    expect(after.x + after.width).toBeLessThanOrEqual(1441);
    expect(after.y).toBeGreaterThanOrEqual(-1);
  });

  test("a click opens the project", async ({ page }) => {
    await zappy(page).click();
    await expect(page).toHaveURL(/\/projects\/zappy$/);
  });

  test("the keyboard opens the project", async ({ page }) => {
    await zappy(page).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/projects\/zappy$/);
  });
});

/** Everything a visitor should see when nothing is allowed to move. */
async function expectFinished(page: Page) {
  await page.goto("/");
  await page.waitForTimeout(300);
  for (const slug of ["shadowlens", "sensai", "dashboard", "mytorch", "livedrop"])
    await expect(scene(page, slug)).toHaveAttribute("data-beat", "done");
  await expect(scene(page, "mytorch").locator("[data-verdict]")).toHaveText("Checkmate");
  await expect(scene(page, "livedrop").locator("img")).toHaveCSS("opacity", "1");
}

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("shows every scene finished and nothing animates", async ({ page }) => {
    await expectFinished(page);
    const running = await page.evaluate(() => document.getAnimations().length);
    expect(running).toBe(0);
  });
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("shows every scene finished", async ({ page }) => {
    await expectFinished(page);
  });
});
