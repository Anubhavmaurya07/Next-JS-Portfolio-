import { test, expect } from "@playwright/test";
import { projects } from "../src/lib/projects";

// /projects (Work): an index of the five product case studies beside the
// chosen one. Client work and samples now live on /freelance; their old
// anchors here land on short pointers to the new home.

const picks = (page: import("@playwright/test").Page) => page.locator("[data-case-pick]");

test("five case studies", async ({ page }) => {
  await page.goto("/projects");
  await expect(picks(page)).toHaveCount(projects.length);
  await expect(picks(page).locator("[data-pick-title]")).toHaveText(projects.map((p) => p.title));
});

test("switch", async ({ page }) => {
  await page.goto("/projects");
  await expect(picks(page).nth(0)).toHaveAttribute("aria-current", "true");
  await picks(page).nth(2).click();
  await expect(page.getByText(projects[2].description)).toBeVisible();
  await expect(page.getByText(projects[0].description)).toBeHidden();
  await expect(picks(page).nth(2)).toHaveAttribute("aria-current", "true");
  await expect(picks(page).nth(0)).not.toHaveAttribute("aria-current", "true");
});

test("the marker follows the chosen case", async ({ page }) => {
  await page.goto("/projects");
  const marker = page.locator("[data-case-indicator]");
  await expect(marker).toHaveCount(1);
  for (const i of [3, 1]) {
    await picks(page).nth(i).click();
    await page.waitForTimeout(450);
    const [m, b] = [await marker.boundingBox(), await picks(page).nth(i).boundingBox()];
    expect(Math.abs(m!.y - b!.y)).toBeLessThan(2);
    expect(Math.abs(m!.height - b!.height)).toBeLessThan(2);
  }
});

test("on a phone, choosing a case brings it into view", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "phones only");
  await page.goto("/projects");
  await picks(page).nth(4).click();
  await expect(page.getByRole("heading", { level: 2, name: projects[4].title })).toBeInViewport();
});

test("links or the private note", async ({ page }) => {
  await page.goto("/projects");
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    await picks(page).nth(i).click();
    const panel = page.locator(`[data-case="${p.slug}"]`);
    if (p.github) await expect(panel.locator(`a[href="${p.github}"]`)).toBeVisible();
    else await expect(panel.getByText(/source and deployment are private/)).toBeVisible();
  }
});

for (const [hash, href] of [
  ["#client-work", "/freelance#work"],
  ["#samples", "/freelance#samples"],
] as const) {
  test(`old anchor ${hash} lands on a pointer to ${href}`, async ({ page }) => {
    await page.goto(`/projects${hash}`);
    const block = page.locator(hash);
    await expect(block).toBeInViewport();
    await expect(block.locator(`a[href="${href}"]`)).toHaveCount(1);
  });
}

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("all five case studies are shown", async ({ page }) => {
    await page.goto("/projects");
    for (const p of projects) {
      await expect(page.getByRole("heading", { level: 2, name: p.title })).toBeVisible();
    }
  });
});
