import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#3c2a21",
          color: "#f9f7f2",
        }}
      >
        <div style={{ fontSize: "72px", lineHeight: 1 }}>☕</div>
        <div style={{ marginTop: "12px", fontSize: "22px", fontWeight: 700 }}>
          Artisan
        </div>
      </div>
    ),
    size,
  );
}
