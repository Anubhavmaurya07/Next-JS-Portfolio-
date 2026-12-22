import { test, expect } from "@playwright/test";

// The sample sites on /freelance: three crop-marked proofs, each one click
// from its live demo. On a wide screen with motion allowed the section pins
// and the proofs slide across as you scroll; otherwise they simply stack.

const SLUGS = ["kinara-dental", "cafe-shirin", "masala-ghar"];

test("three samples", async ({ page }) => {
  await page.goto("/freelance");
  const links = page.locator("#samples a");
  await expect(links).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await expect(links.nth(i)).toHaveAttribute("href", `/samples/${SLUGS[i]}`);
    await expect(links.nth(i)).toHaveText(/Open the sample/);
  }
});

test("pins on desktop", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop only");
  await page.goto("/freelance");
  await expect(page.locator("#samples .pin-spacer")).toHaveCount(1);
});

test("scrolling the pinned section brings the last sample fully into view", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop only");
  await page.goto("/freelance");
  await expect(page.locator("#samples .pin-spacer")).toHaveCount(1);
  const spacer = page.locator("#samples .pin-spacer");
  // Scroll to the end of the pin, where the track has slid all the way.
  await spacer.evaluate((el) => {
    const r = el.getBoundingClientRect();
    window.scrollTo(0, window.scrollY + r.bottom - window.innerHeight - 2);
  });
  await page.waitForTimeout(600);
  const last = page.locator("#samples [data-sample]").last();
  const box = await last.boundingBox();
  const vw = page.viewportSize()!.width;
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(vw);
});

test("the first proof's redline is drawn when the pin starts", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop only");
  await page.goto("/freelance");
  await expect(page.locator("#samples .pin-spacer")).toHaveCount(1);
  await page.locator("#samples .pin-spacer").evaluate((el) => {
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
  });
  const line = page.locator("#samples [data-sample]").first().locator(".redline__line").first();
  await expect.poll(() => line.evaluate((el) => el.getBoundingClientRect().width), { timeout: 3000 }).toBeGreaterThan(100);
});

test("the pinned panel fits the screen", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop only");
  for (const [w, h] of [[1440, 900], [1280, 720]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/freelance");
    await expect(page.locator("#samples .pin-spacer")).toHaveCount(1);
    const panel = await page.locator("#samples [data-pin]").evaluate((el) => el.scrollHeight);
    expect(panel, `${w}×${h}`).toBeLessThanOrEqual(h);
  }
});

test("stacked on mobile", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "mobile only");
  await page.goto("/freelance");
  await page.locator("#samples").scrollIntoViewIfNeeded();
  await expect(page.locator("#samples .pin-spacer")).toHaveCount(0);
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(fits).toBe(true);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("no pin, every proof shown", async ({ page }) => {
    await page.goto("/freelance");
    await expect(page.locator("#samples .pin-spacer")).toHaveCount(0);
    const imgs = page.locator("#samples img");
    await expect(imgs).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await imgs.nth(i).scrollIntoViewIfNeeded();
      await expect(imgs.nth(i)).toBeVisible();
    }
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(fits).toBe(true);
  });
});
