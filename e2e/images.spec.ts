import { test, expect } from "@playwright/test";
import { clientWork, statusLabel } from "../src/lib/clientWork";
import { samples } from "../src/lib/samples";

// Every screenshot the data points at is served as WebP, and its recorded
// size is the file's real size (the redline prints it).

const shots = [
  ...samples.map((s) => s.image),
  ...clientWork.flatMap((w) => (w.image ? [w.image] : [])),
];

test("every screenshot is served as webp", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "data check, once");
  expect(shots.length).toBeGreaterThanOrEqual(4);
  for (const shot of shots) {
    const res = await request.get(shot.src);
    expect(res.status(), shot.src).toBe(200);
    expect(res.headers()["content-type"], shot.src).toBe("image/webp");
    // WebP (VP8/VP8L/VP8X) stores the canvas size in its header.
    const buf = await res.body();
    expect(buf.subarray(0, 4).toString("ascii")).toBe("RIFF");
    const size = webpSize(buf);
    expect(size, shot.src).toEqual({ width: shot.width, height: shot.height });
  }
});

test("status labels come only from the data", async ({}, info) => {
  test.skip(info.project.name !== "desktop", "data check, once");
  const label = (slug: string) => statusLabel(clientWork.find((w) => w.slug === slug)!);
  expect(label("off-route")).toBe("In progress");
  expect(label("sfr-management-solutions")).toBe("Awaiting client sign-off");
  expect(label("the-wearable-art")).toBe("Live");
  for (const slug of ["daylybody", "bawa-fitness", "consulting-firm-website", "meta-ad-creatives"]) {
    expect(label(slug), slug).toBeNull();
  }
});

function webpSize(buf: Buffer): { width: number; height: number } {
  const chunk = buf.subarray(12, 16).toString("ascii");
  if (chunk === "VP8X") {
    return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  }
  if (chunk === "VP8L") {
    const b = buf.readUInt32LE(21);
    return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
  }
  // Lossy VP8: frame header after the 3-byte start code.
  return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
}
