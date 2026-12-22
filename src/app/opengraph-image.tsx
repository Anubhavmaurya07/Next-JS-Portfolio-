import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/site";

// Built once at build time (Node runtime, no request data), so the font
// fetch below runs on the build machine, never per visitor.
export const alt = `${siteConfig.name}, ${siteConfig.role} in Mumbai`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Studio colours as literal hex: an OG image cannot read CSS variables.
// Converted from the oklch values in src/app/tokens.css.
const C = {
  paper: "#f1f7f8",
  paper2: "#e5edef",
  ink: "#030e1a",
  ink2: "#2f3943",
  muted: "#58626a",
  accent: "#e97219",
};

const ROLE = `${siteConfig.role}, Mumbai`;
const PITCH = "Websites, mobile apps and custom software for businesses in India and the Gulf.";
const PHOTO = 380;
const MARK = { o: 18, l: 14 };

/** Hedvig Letters Serif from Google Fonts, subset to the name; null if the
 * build machine is offline, in which case the name falls back to Geist. */
async function hedvig(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Hedvig+Letters+Serif&text=${encodeURIComponent(text)}`)
    ).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const res = await fetch(src[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** Print crop marks: two short ink ticks off each corner of a box of size
 * `box` that sits `o + l` in from this frame's edges. Positions are all
 * positive and the frame has no padding: the image renderer measures
 * absolute boxes from inside a parent's padding. */
function CropMarks({ box }: { box: number }) {
  const { o, l } = MARK;
  const e = o + l; // the box's inset inside the frame
  const far = e + box; // the box's far edge
  const tick = { position: "absolute" as const, backgroundColor: C.ink };
  return (
    <>
      <div style={{ ...tick, top: e, left: 0, width: l, height: 1 }} />
      <div style={{ ...tick, left: e, top: 0, width: 1, height: l }} />
      <div style={{ ...tick, top: e, left: far + o, width: l, height: 1 }} />
      <div style={{ ...tick, left: far - 1, top: 0, width: 1, height: l }} />
      <div style={{ ...tick, top: far - 1, left: 0, width: l, height: 1 }} />
      <div style={{ ...tick, left: e, top: far + o, width: 1, height: l }} />
      <div style={{ ...tick, top: far - 1, left: far + o, width: l, height: 1 }} />
      <div style={{ ...tick, left: far - 1, top: far + o, width: 1, height: l }} />
    </>
  );
}

export default async function OpengraphImage() {
  const [geist, serif, photo] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf")),
    hedvig(siteConfig.name),
    readFile(join(process.cwd(), "public/profile.png")),
  ]);
  const fonts: { name: string; data: ArrayBuffer | Buffer; weight: 400; style: "normal" }[] = [
    { name: "Geist", data: geist, weight: 400, style: "normal" },
  ];
  if (serif) fonts.push({ name: "Hedvig", data: serif, weight: 400, style: "normal" });
  const [first, ...rest] = siteConfig.name.split(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "56px 72px",
          backgroundColor: C.paper,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
          <div style={{ fontSize: 26, color: C.muted }}>{ROLE}</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 18,
              fontFamily: serif ? "Hedvig" : "Geist",
              fontSize: 120,
              lineHeight: 1,
              letterSpacing: -2,
              color: C.ink,
            }}
          >
            <span>{first}</span>
            <span>{rest.join(" ")}</span>
          </div>
          <div style={{ marginTop: 32, maxWidth: 500, fontSize: 30, lineHeight: 1.4, color: C.ink2 }}>{PITCH}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              width: PHOTO + 2 * (MARK.o + MARK.l),
              height: PHOTO + 2 * (MARK.o + MARK.l),
            }}
          >
            <div
              style={{
                position: "absolute",
                top: MARK.o + MARK.l,
                left: MARK.o + MARK.l,
                display: "flex",
                width: PHOTO,
                height: PHOTO,
                backgroundColor: C.paper2,
                borderRadius: 8,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img
                src={`data:image/png;base64,${photo.toString("base64")}`}
                width={PHOTO}
                height={PHOTO}
                style={{ borderRadius: 8 }}
              />
            </div>
            <CropMarks box={PHOTO} />
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: -8, width: PHOTO }}>
            <div style={{ width: 1, height: 10, backgroundColor: C.accent }} />
            <div style={{ flex: 1, height: 1, backgroundColor: C.accent }} />
            <div style={{ padding: "0 12px", fontSize: 18, color: C.muted }}>880 × 880</div>
            <div style={{ flex: 1, height: 1, backgroundColor: C.accent }} />
            <div style={{ width: 1, height: 10, backgroundColor: C.accent }} />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
