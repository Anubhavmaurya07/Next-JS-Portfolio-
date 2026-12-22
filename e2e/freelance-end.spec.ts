import { test, expect } from "@playwright/test";

// The end of /freelance: how working together goes, why trust me (facts
// already on the site, nothing new), and the final ask.

test("four steps", async ({ page }) => {
  await page.goto("/freelance");
  await expect(page.locator("#how li")).toHaveText([/^Free call/, /^Written quote/, /^Milestones/, /^Handover/]);
});

test("trust facts only", async ({ page }) => {
  await page.goto("/freelance");
  const trust = page.locator("#trust");
  await expect(trust).toContainText("five branches");
  await expect(trust).toContainText("three countries");
  await expect(trust.locator('a[href="/projects"]')).toHaveCount(1);
});

test("final ask", async ({ page }) => {
  await page.goto("/freelance");
  const hire = page.locator("#hire");
  await expect(hire.locator('a[href^="https://wa.me/"]')).toHaveCount(1);
  await expect(hire.locator('a[href="/contact"]')).toHaveCount(1);
  await expect(hire.locator('a[href="mailto:amanubhav8521@gmail.com"]')).toHaveCount(1);
  await expect(hire).toContainText("IST, UTC+5:30");
  await expect(hire).toContainText("English, Hindi");
});

test("old anchor", async ({ page }) => {
  await page.goto("/services#hire");
  await expect(page).toHaveURL(/\/freelance#hire$/);
  await expect(page.locator("#hire")).toBeInViewport();
});

test("header Hire me goes to the ask on /freelance and to /freelance elsewhere", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "the header button shows from 960px");
  await page.goto("/freelance");
  await expect(page.locator("header").getByRole("link", { name: "Hire me" })).toHaveAttribute("href", "#hire");
  await page.goto("/resume");
  await expect(page.locator("header").getByRole("link", { name: "Hire me" })).toHaveAttribute("href", "/freelance");
});

test("the floating WhatsApp disc steps aside at the final ask", async ({ page }) => {
  await page.goto("/freelance");
  await page.locator("#hire [data-whatsapp-cta]").scrollIntoViewIfNeeded();
  await expect(page.getByRole("link", { name: "Chat with Anubhav on WhatsApp" })).toBeHidden();
});
