import type { Locator, Page } from "@playwright/test";

/**
 * The opacity a person actually sees: the element's own opacity multiplied by
 * every ancestor's. Playwright's toBeVisible() counts opacity 0 as visible, so
 * "is it hidden by a fade?" needs this instead.
 */
export function effectiveOpacities(locator: Locator): Promise<number[]> {
  return locator.evaluateAll((els) =>
    els.map((el) => {
      let o = 1;
      for (let n: Element | null = el; n; n = n.parentElement) {
        o *= Number(getComputedStyle(n).opacity);
      }
      return Math.round(o * 1000) / 1000;
    }),
  );
}

/**
 * Waits until every finite CSS or Web Animation on the page has finished,
 * so a check reads the settled page rather than a frame mid-fade. Polls from
 * the test side, because page-side polling never runs when the page has
 * JavaScript turned off. `within` limits it to animations on (or inside)
 * elements matching a selector.
 */
export async function settle(
  page: Page,
  { timeout = 5_000, within }: { timeout?: number; within?: string } = {},
): Promise<void> {
  const deadline = Date.now() + timeout;
  for (;;) {
    const running = await page.evaluate(
      (sel) =>
        document.getAnimations().filter((a) => {
          if (a.effect?.getTiming().iterations === Infinity || a.playState !== "running") return false;
          if (!sel) return true;
          const target = (a.effect as KeyframeEffect | null)?.target;
          return target instanceof Element && target.closest(sel) !== null;
        }).length,
      within ?? null,
    );
    if (running === 0) return;
    if (Date.now() > deadline) throw new Error(`settle: ${running} animation(s) still running after ${timeout}ms`);
    await page.waitForTimeout(100);
  }
}
