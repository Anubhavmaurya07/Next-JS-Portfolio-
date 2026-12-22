import { test, expect } from "@playwright/test";
import { effectiveOpacities, settle } from "./helpers";

// With JavaScript off, every page is the finished page: the heading shows and
// nothing that motion would animate is left hidden, on itself or a parent.
test.use({ javaScriptEnabled: false });

for (const path of ["/", "/projects", "/resume", "/contact"]) {
  test(`no-js ${path} is the finished page`, async ({ page }) => {
    await page.goto(path);
    await settle(page);
    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
    expect(await effectiveOpacities(h1)).toEqual([1]);
    const anim = await effectiveOpacities(page.locator("[data-anim]"));
    expect(anim.filter((o) => o !== 1)).toEqual([]);
  });
}
