import { ImageResponse } from "next/og";

export const alt = "In memory of Henry Absalom Chanzu, 1989–2026";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image(): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#123f4a",
        color: "#e8eeef",
      }}
    >
      <div style={{ fontSize: 88 }}>Henry Absalom Chanzu</div>
      <div style={{ fontSize: 40, marginTop: 24 }}>Achanza, 1989–2026</div>
    </div>,
    size,
  );
}
