// Prints docs/cv/cv.html to docs/cv/Anubhav-Maurya-CV.pdf with the Chrome
// already installed on this Mac, then copies it to public/, which is the file
// the site's Download CV button serves: node docs/cv/build.mjs
import { copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(new URL("cv.html", import.meta.url).href);
await page.evaluate(() => document.fonts.ready);
const fonts = await page.evaluate(() => [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`));
if (fonts.some((f) => !f.endsWith(" loaded"))) throw new Error(`font missing: ${fonts.join(", ")}`);
await page.pdf({ path: here("Anubhav-Maurya-CV.pdf"), preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
await copyFile(here("Anubhav-Maurya-CV.pdf"), here("../../public/Anubhav-Maurya-CV.pdf"));
