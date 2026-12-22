import { test, expect, type Page } from "@playwright/test";

// The finish review's plain defects (Hallmark review-finish.md), one test each.

const PAGES = ["/", "/freelance", "/projects", "/resume", "/contact"];

const desktopOnly = (name: string) => test.skip(name !== "desktop", "desktop layout");
const mobileOnly = (name: string) => test.skip(name !== "mobile", "phone layout");

async function box(page: Page, selector: string) {
  const b = await page.locator(selector).first().boundingBox();
  if (!b) throw new Error(`no box for ${selector}`);
  return b;
}

for (const path of PAGES) {
  test(`gate 63: no meta joined with middle dots on ${path}`, async ({ page }) => {
    await page.goto(path);
    const text = await page.locator("body").evaluate((b) => (b as HTMLElement).innerText);
    expect(text).not.toMatch(/\S · \S/);
  });
}

test("gate 63: no arrow glued to a link's words", async ({ page }) => {
  for (const path of ["/freelance", "/projects"]) {
    await page.goto(path);
    // The icons allowed in links name where they go or what they do: the
    // WhatsApp and GitHub marks, the download glyph. Arrows say neither.
    const arrows = await page.locator("main a svg").evaluateAll((svgs) =>
      svgs.filter((s) => {
        const a = s.closest("a")!;
        const href = a.getAttribute("href") ?? "";
        return !/wa\.me|github\.com/.test(href) && !a.hasAttribute("download");
      }).length,
    );
    expect(arrows, path).toBe(0);
  }
});

test("gate 63: no status dot before Taking projects", async ({ page }) => {
  await page.goto("/");
  const tag = page.locator("header").getByText("Taking projects").first();
  await expect(tag).toBeVisible();
  await expect(tag.locator("span[aria-hidden]")).toHaveCount(0);
});

test("gate 54: no ordinals before the What I build titles", async ({ page }) => {
  await page.goto("/freelance");
  const items = page.locator(":is(ol, ul) > li:has(h3)").filter({ hasText: "Ask about this" });
  await expect(items).toHaveCount(5);
  const ordinals = await items.evaluateAll((lis) => lis.filter((li) => /^0\d$/.test(li.firstElementChild!.textContent!.trim())).length);
  expect(ordinals).toBe(0);
});

test("gate 54: a case study opens with its title, its category and year below", async ({ page }) => {
  await page.goto("/projects");
  const panel = page.locator('.case-panel[data-state="active"]');
  const first = await panel.evaluate((a) => a.firstElementChild!.tagName);
  expect(first).toBe("H2");
  await expect(panel.locator("h2 + *")).toContainText("ERP / Fintech");
});

test("gate 3: the chosen case is marked in ink, not orange", async ({ page }) => {
  await page.goto("/projects");
  const ind = page.locator("[data-case-indicator]").first();
  const bg = await ind.evaluate((e) => getComputedStyle(e).backgroundColor);
  const ink = await page.evaluate(() => {
    const p = document.createElement("span");
    p.style.backgroundColor = "var(--color-ink)";
    document.body.append(p);
    const c = getComputedStyle(p).backgroundColor;
    p.remove();
    return c;
  });
  expect(bg).toBe(ink);
});

test("Work: the freelance pointer says what is there", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.locator("main")).not.toContainText("have their own page now");
});

test("Home: the hero lines up with the page's left edge", async ({ page }, info) => {
  desktopOnly(info.project.name);
  await page.goto("/");
  const mark = await box(page, "header a[href='/']");
  const name = await box(page, "[data-hero] h1");
  const rule = await box(page, "#selected-work-title");
  expect(Math.abs(name.x - mark.x)).toBeLessThan(12);
  expect(Math.abs(name.x - rule.x)).toBeLessThan(12);
});

test("Resume: Download CV sits under the lede", async ({ page }, info) => {
  desktopOnly(info.project.name);
  await page.goto("/resume");
  const lede = await box(page, "main h1 + p");
  const cv = await box(page, "main a[download]");
  expect(Math.abs(cv.x - lede.x)).toBeLessThan(2);
  expect(cv.y).toBeGreaterThan(lede.y + lede.height - 1);
});

test("Resume: the tab names the panel, so its head is for screen readers only", async ({ page }) => {
  await page.goto("/resume");
  const head = page.getByRole("heading", { name: "My Experience" });
  await expect(head).toHaveCount(1);
  const b = await head.boundingBox();
  expect(b!.width).toBeLessThanOrEqual(1);
});

test("Resume: the tabs stay in reach while reading", async ({ page }) => {
  await page.goto("/resume");
  const bar = page.locator(".resume-tabs").first();
  await page.mouse.wheel(0, 1800);
  await page.waitForTimeout(300);
  await expect(bar).toBeInViewport();
});

test("Resume: the timeline spine is not orange", async ({ page }) => {
  await page.goto("/resume");
  const line = page.locator('[data-anim="timeline"]');
  const [bg, accent] = await line.evaluate((e) => {
    const probe = document.createElement("span");
    probe.style.backgroundColor = "var(--color-accent)";
    document.body.append(probe);
    const a = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return [getComputedStyle(e).backgroundColor, a];
  });
  expect(bg).not.toBe(accent);
});

test("Contact: the floating WhatsApp disc stays off the form", async ({ page }) => {
  await page.goto("/contact");
  const disc = page.getByRole("link", { name: "Chat with Anubhav on WhatsApp" });
  await page.getByRole("button", { name: "Send message" }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await expect(disc).toBeHidden();
});

test("Freelance: on a phone, a client job's status has its own line", async ({ page }, info) => {
  mobileOnly(info.project.name);
  await page.goto("/freelance");
  const row = page.locator("details:has([data-status])").first();
  const status = await row.locator("[data-status]").boundingBox();
  const kind = await row.locator("[data-status]").evaluate((s) => {
    const r = s.previousElementSibling!.getBoundingClientRect();
    return { y: r.y, bottom: r.bottom };
  });
  expect(status!.y).toBeGreaterThanOrEqual(kind.bottom - 1);
});

// A 1px dash in a list that sits on a half pixel (mid-reveal, or under the
// pinned samples) paints as a pale smear on a 1x screen, so some dashes in a
// list read orange and some grey. Every dash must keep a solid orange row.
async function pixels(page: Page, clip: { x: number; y: number; width: number; height: number }) {
  const png = await page.screenshot({ clip });
  return page.evaluate(async (b64) => {
    const img = new Image();
    img.src = "data:image/png;base64," + b64;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    return Array.from(ctx.getImageData(0, 0, c.width, c.height).data);
  }, png.toString("base64"));
}

for (const [path, list] of [
  ["/freelance#packages", '.price-panel[data-active="true"] li'],
  ["/resume", "[data-timeline] li li"],
] as const) {
  test(`list dashes paint solid orange on ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const dashes = page.locator(`${list} > span[aria-hidden="true"]:first-child`);
    await dashes.first().evaluate((d) => {
      const ul = d.closest("ul")!;
      ul.style.transform = "translateY(0.5px)";
      ul.style.willChange = "transform";
    });
    const n = Math.min(await dashes.count(), 5);
    expect(n).toBeGreaterThan(2);
    for (let i = 0; i < n; i++) {
      const d = dashes.nth(i);
      await d.scrollIntoViewIfNeeded();
      const b = (await d.boundingBox())!;
      const px = await pixels(page, { x: Math.floor(b.x), y: Math.floor(b.y) - 2, width: Math.ceil(b.width), height: Math.ceil(b.height) + 4 });
      let solid = false;
      for (let k = 0; k < px.length; k += 4) if (px[k] >= 220 && px[k + 1] <= 130 && px[k + 2] <= 50) solid = true;
      expect(solid, `dash ${i}`).toBe(true);
    }
  });
}
