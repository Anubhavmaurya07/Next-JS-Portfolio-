import { test, expect } from "@playwright/test";
import { clientWork, statusLabel } from "../src/lib/clientWork";

// The client work index on /freelance: one native <details> row per job,
// in data order, opening to its case.

const rows = (page: import("@playwright/test").Page) => page.locator("#work details");

test("seven rows in data order", async ({ page }) => {
  await page.goto("/freelance");
  await expect(page.locator("#work summary h3")).toHaveText(clientWork.map((w) => w.title));
});

test("status labels only where the data states one", async ({ page }) => {
  await page.goto("/freelance");
  const expected = clientWork.map(statusLabel).filter((s): s is string => Boolean(s));
  expect(expected).toEqual(["In progress", "Awaiting client sign-off", "Live"]);
  await expect(page.locator("#work [data-status]")).toHaveText(expected);
});

test("keyboard open", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "keyboard");
  await page.goto("/freelance");
  const first = rows(page).first();
  await first.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(first).toHaveAttribute("open", "");
  await expect(first.locator("[data-case] li").first()).toBeVisible();
});

test("live link", async ({ page }) => {
  await page.goto("/freelance");
  await expect(page.locator('#work details[data-slug="the-wearable-art"] a[href="https://thewearableart.in"]')).toHaveCount(1);
});

test("no broken images", async ({ page }) => {
  await page.goto("/freelance");
  for (const w of clientWork.filter((w) => w.image)) {
    const row = page.locator(`#work details[data-slug="${w.slug}"]`);
    await row.locator("summary").click();
    const img = row.locator("img");
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
  }
});

test("stand-in only when open", async ({ page }) => {
  await page.goto("/freelance");
  const row = page.locator('#work details[data-slug="off-route"]');
  await expect(row.locator("[data-slot]")).toBeHidden();
  await row.locator("summary").click();
  await expect(row.locator("[data-slot]")).toBeVisible();
  await expect(row.locator("[data-slot]")).toContainText("Screenshot coming");
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("every row opens", async ({ page }) => {
    await page.goto("/freelance");
    const n = await rows(page).count();
    expect(n).toBe(clientWork.length);
    for (let i = 0; i < n; i++) {
      const row = rows(page).nth(i);
      await row.locator("summary").click();
      await expect(row.locator("[data-case] li").first()).toBeVisible();
    }
  });
});
