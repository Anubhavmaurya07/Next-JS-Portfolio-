import { test, expect } from "@playwright/test";

// Phone-width checks: nothing pushes the page sideways, and the menu opens
// with every page in it.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "mobile", "mobile project only");
});

test("no horizontal scroll", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
});

test("menu opens", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  for (const name of ["Home", "Freelance", "Work", "Resume", "Contact"]) {
    await expect(dialog.getByRole("link", { name, exact: true })).toBeVisible();
  }
});
