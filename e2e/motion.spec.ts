import { test, expect } from "@playwright/test";
import { settle } from "./helpers";

// With reduced motion, the page shows its finished state: nothing faded,
// nothing offset, and no pinned (scroll-jacked) sections.
test.use({ reducedMotion: "reduce" });

test("reduced motion shows the finished home page", async ({ page }) => {
  await page.goto("/");
  // "load", not "networkidle": route prefetches and analytics can hold the
  // network open indefinitely without changing what is on screen.
  await page.waitForLoadState("load");
  await settle(page, { within: "[data-anim]" });
  const unsettled = await page.locator("[data-anim]").evaluateAll((els) =>
    els
      .filter((el) => {
        const s = getComputedStyle(el);
        return s.opacity !== "1" || s.transform !== "none";
      })
      .map((el) => el.getAttribute("data-anim")),
  );
  expect(unsettled).toEqual([]);
  expect(await page.evaluate(() => document.querySelectorAll(".pin-spacer").length)).toBe(0);
});
