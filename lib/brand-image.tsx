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
