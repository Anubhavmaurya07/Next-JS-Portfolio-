import { test, expect, type Page } from "@playwright/test";

// /contact: a labelled form with crop marks on focus, the ways to reach
// Anubhav as a ruled list, and a toast that confirms or explains. The email
// endpoint is stubbed: nothing is sent from a test run.

// Radix copies a toast's text into a screen-reader announcement, so look
// inside the toast area itself.
const toasts = (page: Page) => page.getByRole("region", { name: /Notifications/ });

async function fill(page: Page) {
  await page.getByLabel("First name").fill("Test");
  await page.getByLabel("Last name").fill("Client");
  await page.getByLabel("Email").fill("client@example.test");
  await page.getByLabel("Phone").fill("+91 90000 00000");
  await page.getByRole("combobox", { name: "What do you need?" }).click();
  await page.getByRole("option", { name: "Business Website" }).click();
  await page.getByLabel("About your project").fill("A website for a small clinic, with appointment booking.");
}

test("every field has a visible label", async ({ page }) => {
  await page.goto("/contact");
  for (const label of ["First name", "Last name", "Email", "Phone", "About your project"]) {
    await expect(page.getByLabel(label)).toBeVisible();
  }
  await expect(page.getByRole("combobox", { name: "What do you need?" })).toBeVisible();
});

test("success path", async ({ page }) => {
  let body: Record<string, string> = {};
  await page.route("**/api/emails", async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({ json: { success: true } });
  });
  await page.goto("/contact");
  await fill(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(toasts(page).getByText("Message sent")).toBeVisible();
  await expect(page.locator('[data-anim="check"]')).toHaveCount(1);
  expect(body).toMatchObject({
    firstName: "Test",
    lastName: "Client",
    email: "client@example.test",
    phone: "+91 90000 00000",
    service: "Business Website",
    website: "",
  });
  await expect(page.getByLabel("First name")).toHaveValue("");
});

test("error path", async ({ page }) => {
  await page.route("**/api/emails", (route) =>
    route.fulfill({ status: 500, json: { success: false, error: "Error sending email" } }),
  );
  await page.goto("/contact");
  await fill(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(toasts(page).getByText(/didn.t send/)).toBeVisible();
  await expect(toasts(page)).toContainText("Error sending email");
  await expect(page.locator('[data-anim="check"]')).toHaveCount(0);
});

test("a service must be chosen", async ({ page }) => {
  let sent = false;
  await page.route("**/api/emails", (route) => {
    sent = true;
    return route.fulfill({ json: { success: true } });
  });
  await page.goto("/contact");
  await page.getByLabel("First name").fill("Test");
  await page.getByLabel("Last name").fill("Client");
  await page.getByLabel("Email").fill("client@example.test");
  await page.getByLabel("Phone").fill("+91 90000 00000");
  await page.getByLabel("About your project").fill("Hello");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(toasts(page).getByText("Please choose a service")).toBeVisible();
  expect(sent).toBe(false);
});

test("ways to reach me", async ({ page }) => {
  await page.goto("/contact");
  const details = page.locator("[data-contact-details]");
  await expect(details.locator('a[href^="https://wa.me/"]')).toHaveCount(1);
  await expect(details.locator('a[href^="tel:"]')).toHaveCount(1);
  await expect(details.locator('a[href^="mailto:"]')).toHaveCount(1);
  await expect(details).toContainText("Mumbai, Maharashtra, India");
});

test("the project field explains itself in a hint, not a placeholder", async ({ page }) => {
  await page.goto("/contact");
  const message = page.getByLabel("About your project");
  await expect(message).not.toHaveAttribute("placeholder", /./);
  await expect(message).toHaveAccessibleDescription(/What does your business do/);
  await expect(page.getByText("Every field is needed.")).toBeVisible();
});

test("a refused message's toast reads cleanly", async ({ page }) => {
  await page.route("**/api/emails", (route) =>
    route.fulfill({
      status: 429,
      contentType: "application/json",
      body: JSON.stringify({ success: false, error: "Too many submissions. Please try again later." }),
    }),
  );
  await page.goto("/contact");
  await fill(page);
  await page.getByRole("button", { name: "Send message" }).click();
  const toast = toasts(page);
  // One check, so the toast can't close between two.
  await expect(toast).toContainText("Please try again later. Please try again, or message me on WhatsApp.");
});

test("a dropped connection is explained in plain words", async ({ page }) => {
  await page.route("**/api/emails", (route) => route.abort("failed"));
  await page.goto("/contact");
  await fill(page);
  await page.getByRole("button", { name: "Send message" }).click();
  const toast = toasts(page);
  await expect(toast).toContainText("Check your internet connection. Please try again, or message me on WhatsApp.");
});
