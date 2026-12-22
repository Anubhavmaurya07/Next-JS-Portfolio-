import { test, expect } from "@playwright/test";
import { packages, services, contactHref } from "../src/lib/services";

// What I build and the prices on /freelance. The India / International
// switch defaults to India, opens on International from #international,
// never moves the page, and without JS both panels are simply there.

const INDIA = ["From ₹9,999", "From ₹24,999", "From ₹75,000", "₹1,500 / hour"];

test("defaults to India", async ({ page }) => {
  await page.goto("/freelance#packages");
  for (const t of INDIA) await expect(page.getByText(t, { exact: true })).toBeVisible();
  await expect(page.getByText("$30 / hour", { exact: true })).toBeHidden();
});

test("international link", async ({ page }) => {
  await page.goto("/freelance#international");
  await expect(page.getByText("$30 / hour", { exact: true })).toBeVisible();
  await expect(page.getByText("Quoted after a free call", { exact: true })).toBeVisible();
  await expect(page.getByText("From ₹9,999", { exact: true })).toBeHidden();
  await expect(page.getByRole("radio", { name: "International" })).toBeInViewport();
});

test("switch keeps scroll", async ({ page }) => {
  await page.goto("/freelance");
  const intl = page.getByRole("radio", { name: "International" });
  await intl.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const before = await page.evaluate(() => window.scrollY);
  await intl.click();
  await expect(intl).toHaveAttribute("aria-checked", "true");
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => location.hash)).toBe("#international");
  const after = await page.evaluate(() => window.scrollY);
  expect(Math.abs(after - before)).toBeLessThan(4);
  await expect(page.getByText("$30 / hour", { exact: true })).toBeVisible();
  // and back
  await page.getByRole("radio", { name: "India" }).click();
  await expect(page.getByText("From ₹24,999", { exact: true })).toBeVisible();
  expect(Math.abs((await page.evaluate(() => window.scrollY)) - before)).toBeLessThan(4);
});

test("arrow keys move between regions", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "keyboard");
  await page.goto("/freelance#packages");
  const india = page.getByRole("radio", { name: "India" });
  await india.focus();
  await page.keyboard.press("ArrowRight");
  const intl = page.getByRole("radio", { name: "International" });
  await expect(intl).toBeFocused();
  await expect(intl).toHaveAttribute("aria-checked", "true");
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("both panels readable", async ({ page }) => {
    await page.goto("/freelance");
    await expect(page.getByText("₹1,500 / hour", { exact: true })).toBeVisible();
    await expect(page.getByText("$30 / hour", { exact: true })).toBeVisible();
    await expect(page.getByRole("radio")).toHaveCount(0);
  });
});

test("package CTAs", async ({ page }) => {
  await page.goto("/freelance#packages");
  for (const pkg of packages) {
    const card = page.locator("[data-package]", { has: page.getByRole("heading", { name: pkg.name, exact: true }) });
    await expect(card).toHaveCount(1);
    const wa = await card.locator('a[href^="https://wa.me/"]').getAttribute("href");
    expect(decodeURIComponent(wa!.split("text=")[1])).toContain(`I'm interested in the ${pkg.name} package`);
    await expect(card.locator(`a[href="${contactHref(pkg.service)}"]`)).toHaveCount(1);
  }
  await expect(page.locator("[data-package]").filter({ hasText: "Most popular" })).toHaveCount(1);
  await expect(page.locator('[data-package]:has-text("Most popular") h4')).toHaveText("Business Website");
});

test("services link to contact", async ({ page }) => {
  await page.goto("/freelance");
  const links = page.locator("#build a");
  await expect(links).toHaveCount(services.length);
  for (let i = 0; i < services.length; i++) {
    await expect(links.nth(i)).toHaveAttribute("href", contactHref(services[i].service));
  }
});

test("care plan note kept", async ({ page }) => {
  await page.goto("/freelance#packages");
  await expect(page.locator("#packages")).toContainText("monthly care plan");
});
