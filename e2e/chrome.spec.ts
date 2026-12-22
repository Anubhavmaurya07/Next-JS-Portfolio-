import { test, expect } from "@playwright/test";

// The site chrome every page shares: the header (nav, availability, the one
// orange action) and the footer with every way to reach Anubhav.

test("nav order", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop nav only");
  await page.goto("/");
  const names = await page.locator("header nav a").allTextContents();
  expect(names.map((n) => n.trim())).toEqual(["Home", "Freelance", "Work", "Resume", "Contact"]);
});

test("hire me", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop header action");
  await page.goto("/");
  await expect(page.locator('header a:has-text("Hire me")')).toHaveAttribute("href", "/freelance");
});

test("taking projects", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("header")).toContainText("Taking projects");
});

test("footer", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  for (const href of [
    "mailto:amanubhav8521@gmail.com",
    "tel:+917068220038",
    "https://www.linkedin.com/in/anubhav-maurya-663593248/",
    "https://github.com/Anubhavmaurya07",
    "/Anubhav-Maurya-CV.pdf",
  ]) {
    await expect(footer.locator(`a[href="${href}"]`).first(), href).toBeAttached();
  }
  await expect(footer).toContainText("IST, UTC+5:30");
});
