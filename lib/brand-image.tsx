import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";

const GREEN = "#1E3B32";
const ORANGE = "#D9822B";
const CREAM = "#F3EEE5";

export function Mark({ width }: { width: number }) {
  return (
    <svg width={width} height={(width * 100) / 120} viewBox="0 0 120 100" fill="none">
      <path
        d="M14 20 V58 H106 V20"
        stroke={GREEN}
        strokeWidth={14}
        strokeLinecap="square"
        fill="none"
      />
      <circle cx={60} cy={86} r={9} fill={ORANGE} />
    </svg>
  );
}

/** Space Grotesk 600 for the share image. Falls back to the default font offline. */
async function loadFont() {
  "use cache";
  cacheLife("max");
  try {
    const css = await (
      await fetch("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600")
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return undefined;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return undefined;
  }
}

export async function ogImage(size: { width: number; height: number }, tagline: string) {
  const font = await loadFont();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: CREAM,
          color: GREEN,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 110px",
          fontFamily: font ? "Space Grotesk" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <Mark width={150} />
          <div style={{ display: "flex", marginLeft: 36, fontSize: 96, fontWeight: 600 }}>
            baraqa<span style={{ color: ORANGE }}>.</span>lab
          </div>
        </div>
        <div style={{ marginTop: 48, fontSize: 42, opacity: 0.8 }}>{tagline}</div>
      </div>
    ),
    {
      ...size,
      fonts: font
        ? [{ name: "Space Grotesk", data: font, weight: 600, style: "normal" }]
        : undefined,
    },
  );
}

export async function appIcon(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: CREAM,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Mark width={Math.round(size * 0.62)} />
      </div>
    ),
    { width: size, height: size },
  );
}
