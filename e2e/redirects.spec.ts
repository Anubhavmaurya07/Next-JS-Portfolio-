import { test, expect } from "@playwright/test";

// /services became /freelance. Old links (and their #anchors) must land there.

test("services redirects permanently", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "server check, once");
  const res = await request.get("/services", { maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers()["location"]).toBe("/freelance");
});

test("services anchor survives the redirect", async ({ page }) => {
  await page.goto("/services#packages");
  await expect(page).toHaveURL(/\/freelance#packages$/);
});
