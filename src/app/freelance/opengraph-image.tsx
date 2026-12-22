import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = "Anubhav Maurya, freelance web, app and software developer in Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Studio colours as hex: an OG image cannot read CSS variables.
const PAPER = "#f1f7f8";
const INK = "#030e1a";
const INK_2 = "#2f3943";
const MUTED = "#58626a";
const ACCENT = "#e97219";

const HEAD = "Websites, apps and software for your business.";

// Hedvig Letters Serif, subset to the headline, from Google Fonts. If the
// fetch fails the card still renders, in the default face.
async function hedvig(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Hedvig+Letters+Serif&text=${encodeURIComponent(text)}`)
    ).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const serif = await hedvig(HEAD);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: PAPER,
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(3,14,26,0.18) 1px, transparent 1.4px)`,
          backgroundSize: "24px 24px",
          color: INK,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: INK_2 }}>{siteConfig.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: serif ? "Hedvig" : undefined,
              fontSize: 84,
              lineHeight: 1.05,
              maxWidth: 940,
              color: INK,
            }}
          >
            {HEAD}
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 40 }}>
            <div style={{ display: "flex", width: 1, height: 9, backgroundColor: ACCENT }} />
            <div style={{ display: "flex", width: 160, height: 1, backgroundColor: ACCENT }} />
            <div style={{ display: "flex", width: 1, height: 9, backgroundColor: ACCENT }} />
            <div style={{ display: "flex", marginLeft: 20, fontSize: 26, color: MUTED }}>
              Mumbai, for businesses in India and abroad
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: serif ? [{ name: "Hedvig", data: serif, weight: 400, style: "normal" }] : [] },
  );
}
