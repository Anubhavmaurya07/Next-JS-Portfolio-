import { test, expect, type Page } from "@playwright/test";

// The final code review's findings, one test each.

const desktopOnly = (name: string) => test.skip(name !== "desktop", "desktop layout");
const mobileOnly = (name: string) => test.skip(name !== "mobile", "phone layout");
const motionReady = (page: Page) => page.waitForFunction(() => document.documentElement.classList.contains("gsap-ready"));

test("a malformed link hash doesn't break the freelance page", async ({ page }, info) => {
  desktopOnly(info.project.name);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/freelance#100%");
  await motionReady(page);
  await page.waitForTimeout(500);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("for your business");
  expect(errors).toEqual([]);
});

test.describe("a phone held sideways", () => {
  test.use({ viewport: { width: 844, height: 390 } });

  test("still shows the sample screenshots", async ({ page }, info) => {
    desktopOnly(info.project.name);
    await page.goto("/freelance");
    await motionReady(page);
    const imgs = page.locator("[data-sample] img");
    await expect(imgs).toHaveCount(3);
    const widths = await imgs.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
    for (const w of widths) expect(w).toBeGreaterThan(150);
  });
});

test("tabbing back into the sample track brings each sample into view", async ({ page }, info) => {
  desktopOnly(info.project.name);
  await page.goto("/freelance");
  await motionReady(page);
  const firstHref = await page.locator("[data-sample] a").first().getAttribute("href");
  const after = page.getByRole("link", { name: "Ask about this" }).first();
  await after.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await after.focus();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Shift+Tab");
    if ((await page.evaluate(() => document.activeElement?.getAttribute("href"))) === firstHref) break;
  }
  expect(await page.evaluate(() => document.activeElement?.getAttribute("href"))).toBe(firstHref);
  await page.waitForTimeout(1000);
  const r = await page.evaluate(() => {
    const b = document.activeElement!.getBoundingClientRect();
    return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, w: innerWidth, h: innerHeight };
  });
  expect(r.left).toBeGreaterThanOrEqual(0);
  expect(r.right).toBeLessThanOrEqual(r.w);
  expect(r.top).toBeGreaterThanOrEqual(0);
  expect(r.bottom).toBeLessThanOrEqual(r.h);
});

test("the open menu covers the header and the WhatsApp button", async ({ page }, info) => {
  mobileOnly(info.project.name);
  await page.goto("/");
  const disc = page.getByRole("link", { name: "Chat with Anubhav on WhatsApp" });
  await expect(disc).toBeVisible();
  const d = (await disc.boundingBox())!;
  const w = (await page.getByRole("banner").getByRole("link", { name: "Anubhav Maurya, home" }).boundingBox())!;
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.waitForTimeout(700);
  const hits = await page.evaluate(
    (pts) => {
      // Radix turns pointer events off on the page while the menu is open;
      // turn them back on so the hit test follows paint order.
      document.body.style.pointerEvents = "auto";
      return pts.map(([x, y]) => {
        const el = document.elementFromPoint(x, y);
        return !!el && (!!el.closest('[role="dialog"]') || el.classList.contains("scrim"));
      });
    },
    [
      [w.x + w.width / 2, w.y + w.height / 2],
      [d.x + d.width / 2, d.y + d.height / 2],
    ],
  );
  expect(hits).toEqual([true, true]);
});

for (const [path, title] of [
  ["/freelance", "Freelance web, app and software developer"],
  ["/projects", "Work"],
  ["/resume", "Resume"],
  ["/contact", "Contact"],
] as const) {
  test(`${path} shares with its own title, description and address`, async ({ request }, info) => {
    desktopOnly(info.project.name);
    const html = await (await request.get(path)).text();
    const meta = (p: string) => html.match(new RegExp(`<meta (?:property|name)="${p}" content="([^"]*)"`))?.[1];
    expect(meta("og:title")).toContain(title);
    expect(meta("twitter:title")).toContain(title);
    expect(meta("og:description")).toBe(meta("description"));
    expect(meta("twitter:description")).toBe(meta("description"));
    expect(meta("og:url")).toMatch(new RegExp(`${path}$`));
    expect(meta("og:image")).toBeTruthy();
  });
}

test("if the page's scripts never load, Work and Resume show everything", async ({ page }) => {
  await page.route(/\/_next\/static\/chunks\/.+\.js(\?.*)?$/, (r) => r.abort());
  await page.goto("/projects");
  await page.waitForFunction(() => document.documentElement.classList.contains("js-ready"));
  const cases = page.locator(".case-panel");
  await expect(cases).toHaveCount(5);
  for (const c of await cases.all()) await expect(c).toBeVisible();
  await expect(page.locator(".case-index")).toBeHidden();

  await page.goto("/resume");
  await page.waitForFunction(() => document.documentElement.classList.contains("js-ready"));
  const panels = page.locator(".resume-panel");
  await expect(panels).toHaveCount(4);
  for (const p of await panels.all()) await expect(p).toBeVisible();
  await expect(page.locator(".resume-tabs")).toBeHidden();
});

for (const [path, words] of [
  ["/", "Anubhav Maurya"],
  ["/freelance", "Websites, apps and software for your business."],
] as const) {
  test(`the split heading on ${path} reads as text to a screen reader`, async ({ page }) => {
    await page.goto(path);
    await motionReady(page);
    await page.waitForTimeout(300);
    const readable = await page
      .locator("h1")
      .first()
      .evaluate((h) => {
        const walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
        let out = "";
        for (let n = walk.nextNode(); n; n = walk.nextNode()) {
          if (!n.parentElement!.closest('[aria-hidden="true"]')) out += n.textContent;
        }
        return out.replace(/\s+/g, " ").trim();
      });
    expect(readable).toContain(words);
  });
}

test("Resume hydrates cleanly after the next work anniversary", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.clock.setFixedTime(new Date("2027-03-01T10:00:00"));
  await page.goto("/resume");
  await page.waitForTimeout(1500);
  expect(errors.filter((e) => /hydrat|#418|#423|#425|did not match/i.test(e))).toEqual([]);
});
