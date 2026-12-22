import { test, expect } from "@playwright/test";
import { effectiveOpacities } from "./helpers";

// /freelance is the page Anubhav sends clients. Its first screen must carry
// the headline, the pitch, the WhatsApp action and a piece of real work.

test.describe("hero", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("hero fold", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "laptop fold");
    await page.goto("/freelance");
    const top = page.locator("#top");
    await expect(top.locator("h1")).toBeInViewport({ ratio: 1 });
    await expect(top.locator("[data-hero-sentence]")).toBeInViewport({ ratio: 1 });
    await expect(top.locator('a[href^="https://wa.me/"]')).toBeInViewport({ ratio: 1 });
  });
});

test("hero shows work", async ({ page }) => {
  await page.goto("/freelance");
  const src = (await page.locator("#top img").first().getAttribute("src")) ?? "";
  expect(decodeURIComponent(src)).toMatch(/\/(work|samples-shots)\//);
});

test("section order", async ({ page }) => {
  await page.goto("/freelance");
  const ids = await page.locator("main > section[id]").evaluateAll((els) => els.map((e) => e.id));
  expect(ids).toEqual(["top", "work", "samples", "build", "packages", "how", "trust", "hire"]);
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("no-js hero is finished", async ({ page }) => {
    await page.goto("/freelance");
    const h1 = page.locator("#top h1");
    await expect(h1).toBeVisible();
    expect(await effectiveOpacities(h1)).toEqual([1]);
  });
});

test("sitemap", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "server check, once");
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).toContain("/freelance</loc>");
  expect(xml).not.toContain("/services");
});

// Hero review fixes (Hallmark gate, 2026-12-17).

test.describe("headline lines", () => {
  test.use({ javaScriptEnabled: false });
  for (const [w, h] of [[375, 812], [1280, 800], [1440, 900], [1920, 1080]] as const) {
    test(`three unbroken lines at ${w}`, async ({ page }, info) => {
      test.skip(info.project.name !== "desktop", "sized by viewport");
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/freelance");
      const lines = page.locator("#top h1 [data-split] > span");
      await expect(lines).toHaveText(["Websites, apps", "and software", "for your business."].map((t) => new RegExp(`^${t}\\s*$`)));
      const wraps = await lines.evaluateAll((els) => els.map((e) => e.getClientRects().length));
      expect(wraps).toEqual([1, 1, 1]);
    });
  }
});

test("metric guides are named", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "guides show from 640px");
  await page.goto("/freelance");
  const readouts = page.locator("#top [data-readout]");
  await expect(readouts).toHaveText([/^Cap height \d+$/, /^x-height \d+$/, /^Baseline$/]);
});

test("one orange fill: the header action is outlined", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "header action shows on desktop");
  await page.goto("/freelance");
  await expect(page.locator("header").getByRole("link", { name: "Hire me" })).not.toHaveClass(/btn--primary/);
});

test("floating WhatsApp waits while the hero's WhatsApp action shows", async ({ page }) => {
  const float = page.getByRole("link", { name: "Chat with Anubhav on WhatsApp" });
  await page.goto("/freelance");
  await expect(page.locator("#top [data-whatsapp-cta]")).toBeInViewport();
  await expect(float).toBeHidden();
  // /contact lists WhatsApp itself and never shows the disc (finish.spec.ts).
  await page.goto("/projects");
  await expect(float).toBeVisible();
});

test.describe("phone first screen", () => {
  test.use({ viewport: { width: 375, height: 812 } });
  test("shows the work with its redline", async ({ page }, info) => {
    test.skip(info.project.name !== "mobile", "phone");
    await page.goto("/freelance");
    await expect(page.locator("#top .redline")).toBeInViewport({ ratio: 1 });
    const [cta, quote] = await Promise.all([
      page.locator("#top [data-whatsapp-cta]").boundingBox(),
      page.locator("#top").getByRole("link", { name: "Get a free quote" }).boundingBox(),
    ]);
    expect(Math.abs((cta?.x ?? 0) - (quote?.x ?? 99))).toBeLessThan(1);
  });
});
