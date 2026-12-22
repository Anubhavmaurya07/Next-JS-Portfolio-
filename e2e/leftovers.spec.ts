import { test, expect } from "@playwright/test";
import { readFileSync, existsSync } from "node:fs";

// The pages around the main five: the link-preview card, the 404, and the
// packages the old design needed.

test("the link preview is a Studio card", async ({ request, page }) => {
  const res = await request.get("/opengraph-image");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
  // Its ground is Studio paper (#f1f7f8), not the old near-black.
  await page.goto("/");
  const corner = await page.evaluate(async () => {
    const img = new Image();
    img.src = "/opengraph-image";
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    return { size: [c.width, c.height], rgb: Array.from(ctx.getImageData(8, 8, 1, 1).data.slice(0, 3)) };
  });
  expect(corner.size).toEqual([1200, 630]);
  const [r, g, b] = corner.rgb;
  expect(Math.abs(r - 0xf1) + Math.abs(g - 0xf7) + Math.abs(b - 0xf8)).toBeLessThan(12);
});

test("the 404 page leads somewhere", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't exist.");
  await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "See freelance work" })).toHaveAttribute("href", "/freelance");
  // A button inside a link is invalid HTML and reads twice to a screen reader.
  await expect(page.locator("main a button, main button a")).toHaveCount(0);
});

test("the old design's packages and parts are gone", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const name of ["framer-motion", "react-type-animation", "react-countup"]) {
    expect(deps[name], name).toBeUndefined();
  }
  for (const file of ["src/components/Social.tsx", "src/components/PageTransition.tsx", "src/components/Typewriter.tsx"]) {
    expect(existsSync(file), file).toBe(false);
  }
});
