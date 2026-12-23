import type { Page } from "@playwright/test";

/** Waits until every card in the homepage pile has finished being dealt. */
export const cardsLanded = (page: Page) =>
  page
    .locator("[data-pile] a")
    .evaluateAll((els) =>
      Promise.all(els.flatMap((el) => el.getAnimations().map((a) => a.finished))),
    );
