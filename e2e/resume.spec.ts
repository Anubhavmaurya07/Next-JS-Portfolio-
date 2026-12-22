import { test, expect } from "@playwright/test";

// /resume: four tabs over a full-width document. Experience is a timeline
// with a 1px accent guide that draws down it as you scroll (motion allowed
// only); nothing sits in a fixed-height scroll box; without JS every section
// is simply there.

const TABS: [string, string][] = [
  ["Experience", "My Experience"],
  ["Education", "My Education"],
  ["Skills", "My Skills"],
  ["About me", "About me"],
];

test("tabs", async ({ page }) => {
  await page.goto("/resume");
  for (const [tab, heading] of TABS) {
    await page.getByRole("tab", { name: tab }).click();
    await expect(page.getByRole("tabpanel").getByRole("heading", { level: 3, name: heading })).toBeVisible();
  }
});

test("content kept", async ({ page }) => {
  await page.goto("/resume");
  const panel = page.getByRole("tabpanel", { name: "Experience" });
  for (const t of [
    "Freelance Web Developer",
    "Travkings Tours and Travels",
    "Binny's Jewellery Pvt Ltd",
    "Xircls Pvt Ltd",
    "Digilateral Solution",
    "KBiz-360 ERP",
    "Sales CRM",
    "Smart Connect",
    "Travkings Booking Engine",
  ]) {
    await expect(panel).toContainText(t);
  }
});

test("a system opens to its details", async ({ page }) => {
  await page.goto("/resume");
  const row = page.locator("details", { hasText: "KBiz-360 ERP" });
  await expect(row.getByText(/Tally-compatible posting engine/)).toBeHidden();
  await row.locator("summary").click();
  await expect(row.getByText(/Tally-compatible posting engine/)).toBeVisible();
});

test("no scroll box, and the timeline uses the width", async ({ page }, info) => {
  await page.goto("/resume");
  await expect(page.locator("[role=tabpanel] [data-radix-scroll-area-viewport]")).toHaveCount(0);
  const tl = await page.locator("[data-timeline]").boundingBox();
  const vw = page.viewportSize()!.width;
  // the container is the page width less its gutters, capped at 1312px
  expect(tl!.width).toBeGreaterThan(Math.min(vw, 1440) * (info.project.name === "desktop" ? 0.8 : 0.85));
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(fits).toBe(true);
});

test("timeline draws with motion", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "scroll motion is for wide screens");
  await page.goto("/resume");
  const line = page.locator('[data-anim="timeline"]');
  await expect(line).toHaveCount(1);
  await expect.poll(() => line.evaluate((el) => getComputedStyle(el).transform)).not.toBe("none");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("timeline stays still", async ({ page }) => {
    await page.goto("/resume");
    const line = page.locator('[data-anim="timeline"]');
    await expect(line).toHaveCount(1);
    await page.waitForTimeout(500);
    expect(await line.evaluate((el) => getComputedStyle(el).transform)).toBe("none");
  });
});

test("the tab marker follows the selected tab", async ({ page }) => {
  await page.goto("/resume");
  const marker = page.locator("[data-tab-indicator]");
  for (const [tab] of TABS) {
    const t = page.getByRole("tab", { name: tab });
    await t.click();
    await page.waitForTimeout(400);
    const [m, b] = [await marker.boundingBox(), await t.boundingBox()];
    expect(Math.abs(m!.x - b!.x)).toBeLessThan(2);
    expect(Math.abs(m!.width - b!.width)).toBeLessThan(2);
  }
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("every section is shown", async ({ page }) => {
    await page.goto("/resume");
    for (const [, heading] of TABS) {
      await expect(page.getByRole("heading", { level: 3, name: heading })).toBeVisible();
    }
  });
});
