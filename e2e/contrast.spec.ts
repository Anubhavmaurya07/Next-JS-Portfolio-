import { test, expect, type Page } from "@playwright/test";

// Every piece of visible text on every page must be readable against what it
// actually sits on: WCAG AA, 4.5:1 for body text and 3:1 for large text
// (24px and up, or 18.66px bold). Colours are resolved by the browser itself
// (a 1px canvas paint), so oklch(), color-mix() and alpha all count, and the
// background is the real stack of ancestor fills (and positioned underlays)
// composited over the page.

type Miss = { text: string; ratio: number; min: number; fg: string; bg: string };

async function lowContrast(page: Page): Promise<Miss[]> {
  return page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    const rgba = (color: string): [number, number, number, number] => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "#000";
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2], d[3] / 255];
    };
    const over = (top: number[], under: number[]) => {
      const a = top[3];
      return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1);
    };
    const lum = (c: number[]) => {
      const [r, g, b] = c.slice(0, 3).map((v) => {
        v /= 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const hex = (c: number[]) => "#" + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
    const page = rgba(getComputedStyle(document.documentElement).backgroundColor);
    const ground = page[3] > 0 ? page : rgba(getComputedStyle(document.body).backgroundColor);

    const misses: Miss[] = [];
    for (const el of Array.from(document.body.querySelectorAll<HTMLElement>("*"))) {
      const own = Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim());
      if (!own || el.closest("svg, script, style, noscript, [hidden]")) continue;
      const cs = getComputedStyle(el);
      const box = el.getBoundingClientRect();
      if (box.width <= 1 || box.height <= 1 || cs.visibility !== "visible" || box.right < 0 || box.left > innerWidth) continue;

      let opacity = 1;
      const fills: number[][] = [];
      let onPicture = false;
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      for (let a: HTMLElement | null = el; a; a = a.parentElement) {
        const s = getComputedStyle(a);
        opacity *= parseFloat(s.opacity);
        if (s.backgroundImage.includes("url(")) onPicture = true;
        const f = rgba(s.backgroundColor);
        if (f[3] > 0 && fills.length < 8) fills.push(f);
        // An absolutely positioned earlier sibling under the text (a sliding
        // indicator, say) paints between this box and its parent's fill.
        for (let u = a.previousElementSibling; u; u = u.previousElementSibling) {
          const us = getComputedStyle(u);
          if (us.position !== "absolute" && us.position !== "fixed") continue;
          const r = u.getBoundingClientRect();
          if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) continue;
          const uf = rgba(us.backgroundColor);
          if (uf[3] > 0 && fills.length < 8) fills.push([uf[0], uf[1], uf[2], uf[3] * parseFloat(us.opacity)]);
        }
      }
      if (opacity < 0.05 || onPicture) continue; // deliberately hidden, or text on a photo

      let bg = [...ground.slice(0, 3), 1];
      for (const f of fills.reverse()) bg = over(f, bg);
      let fgc = rgba(cs.color);
      const stroke = parseFloat(cs.getPropertyValue("-webkit-text-stroke-width"));
      if (fgc[3] === 0 && stroke > 0) fgc = rgba(cs.getPropertyValue("-webkit-text-stroke-color"));
      const fg = over([fgc[0], fgc[1], fgc[2], fgc[3] * opacity], bg);

      const [hi, lo] = [lum(fg), lum(bg)].sort((x, y) => y - x);
      const ratio = (hi + 0.05) / (lo + 0.05);
      const size = parseFloat(cs.fontSize);
      const large = size >= 24 || (size >= 18.66 && parseInt(cs.fontWeight) >= 700);
      const min = large ? 3 : 4.5;
      if (ratio < min - 0.01) {
        misses.push({ text: el.textContent!.trim().replace(/\s+/g, " ").slice(0, 48), ratio: +ratio.toFixed(2), min, fg: hex(fg), bg: hex(bg) });
      }
    }
    return misses;
  });
}

async function ready(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState("load");
  await page.evaluate(() => document.fonts.ready);
}

test.use({ reducedMotion: "reduce" });

for (const path of ["/", "/freelance", "/contact", "/this-page-does-not-exist"]) {
  test(`readable text on ${path}`, async ({ page }) => {
    await ready(page, path);
    expect(await lowContrast(page)).toEqual([]);
  });
}

test("readable text on /projects, every project", async ({ page }) => {
  await ready(page, "/projects");
  const picks = page.locator("main button, section button").filter({ hasText: /^\s*0\d/ });
  expect(await picks.count()).toBeGreaterThan(1);
  const misses: Miss[] = [...(await lowContrast(page))];
  for (let i = 0; i < (await picks.count()); i++) {
    await picks.nth(i).click();
    misses.push(...(await lowContrast(page)));
  }
  expect(misses).toEqual([]);
});

test("readable text on /resume, every tab", async ({ page }) => {
  await ready(page, "/resume");
  const misses: Miss[] = [];
  for (const name of ["Experience", "Education", "Skills", "About me"]) {
    await page.getByRole("tab", { name }).click();
    misses.push(...(await lowContrast(page)));
  }
  expect(misses).toEqual([]);
});
