import { test, expect } from "@playwright/test";

// Wiring the redesign must keep: form fields, the service preselect, the CV
// download, WhatsApp links with a ready message, and the Person JSON-LD.

test("contact form keeps its fields", async ({ page }) => {
  await page.goto("/contact");
  for (const name of ["firstName", "lastName", "email", "phone"]) {
    await expect(page.locator(`input[name=${name}]`)).toBeVisible();
  }
  await expect(page.locator("textarea[name=message]")).toBeVisible();
});

test("service preselect", async ({ page }) => {
  await page.goto("/contact?service=Mobile%20App");
  await expect(page.getByRole("combobox")).toContainText("Mobile App");
});

test("CV download", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href="/Anubhav-Maurya-CV.pdf"][download]').first()).toBeAttached();
});

test("whatsapp links", async ({ page }) => {
  for (const path of ["/", "/contact"]) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href^="https://wa.me/917068220038"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));
    expect(hrefs.length, `whatsapp links on ${path}`).toBeGreaterThan(0);
    for (const href of hrefs) expect(href).toContain("text=");
  }
});

test("json-ld", async ({ page }) => {
  await page.goto("/");
  const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(raw ?? "{}");
  expect(data["@type"]).toBe("Person");
  expect(data.name).toBe("Anubhav Maurya");
});
