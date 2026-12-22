import { test, expect } from "@playwright/test";
import { companiesWorkedWith, countriesInUse, shippedSystems, yearsOfExperience } from "../src/lib/site";

// Home: the name set large with its font guides, one sentence, two actions,
// a square crop-marked photo, four plain figures and a "Selected work" strip.

const STATS: [string, string][] = [
  ["Years of experience", `${yearsOfExperience()}+`],
  ["Systems shipped", String(shippedSystems)],
  ["Companies built for", String(companiesWorkedWith)],
  ["Countries in use", String(countriesInUse)],
];

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });

  test("name in html", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Anubhav Maurya");
  });

  test("stats in html", async ({ page }) => {
    await page.goto("/");
    for (const [label, figure] of STATS) {
      const stat = page.locator("[data-stat]", { hasText: label });
      await expect(stat).toHaveCount(1);
      await expect(stat).toContainText(figure);
    }
  });
});

test("actions", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("[data-hero]");
  await expect(hero.locator('a[href="/freelance"]')).toHaveCount(1);
  await expect(hero.locator('a[href="/Anubhav-Maurya-CV.pdf"][download]')).toHaveCount(1);
});

test.describe("at 1280x800", () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  test("fold", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("[data-hero]");
    await expect(page.locator("h1")).toBeInViewport({ ratio: 1 });
    await expect(hero.locator("[data-pitch]")).toBeInViewport({ ratio: 1 });
    await expect(hero.locator('a[href="/freelance"]')).toBeInViewport({ ratio: 1 });
    await expect(hero.locator('a[href="/Anubhav-Maurya-CV.pdf"]')).toBeInViewport({ ratio: 1 });
  });
});

test("measure is decorative", async ({ page }) => {
  await page.goto("/");
  const measure = page.locator("[data-measure]");
  await expect(measure).toHaveCount(1);
  await expect(measure).toHaveAttribute("aria-hidden", "true");
});

test("the measure reads the letter under the pointer", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "a fine pointer only");
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.classList.contains("gsap-ready"));
  await page.waitForTimeout(900); // let the name finish rising
  // the first letter of the name: "A"
  const box = await page.evaluate(() => {
    const h1 = document.querySelector("h1")!;
    const walker = document.createTreeWalker(h1.querySelector("[data-name]")!, NodeFilter.SHOW_TEXT);
    const node = walker.nextNode()!;
    const r = document.createRange();
    r.setStart(node, 0);
    r.setEnd(node, 1);
    const b = r.getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  });
  await page.mouse.move(box.x, box.y);
  await expect(page.locator("[data-measure-readout]")).toHaveText(/^A \d+px$/);
});

test("photo is square, crop-marked, with no ring", async ({ page }) => {
  await page.goto("/");
  const photo = page.locator("[data-photo]");
  await expect(photo).toHaveClass(/\bcrop\b/);
  const b = await photo.boundingBox();
  expect(Math.abs(b!.width - b!.height)).toBeLessThan(2);
  await expect(page.locator("[data-hero] svg circle")).toHaveCount(0);
});

test("selected work leads to freelance and products", async ({ page }) => {
  await page.goto("/");
  const strip = page.locator("#selected-work");
  await expect(strip.locator('a[href="/freelance#work"]')).toHaveCount(1);
  await expect(strip.locator('a[href="/projects"]')).toHaveCount(1);
});
