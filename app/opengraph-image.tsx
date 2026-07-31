import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = "The Artisan Roast — artisan coffee in Seattle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "72px",
          background: "linear-gradient(135deg, #3c2a21 0%, #2f211a 45%, #86935e 100%)",
          color: "#f9f7f2",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "auto",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "999px",
              background: "rgba(249, 247, 242, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
            }}
          >
            ☕
          </div>
          <div style={{ fontSize: "28px", opacity: 0.9 }}>{siteConfig.name}</div>
        </div>
        <div style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.05, maxWidth: "900px" }}>
          Artisanal Brew & Hearth
        </div>
        <div style={{ marginTop: "24px", fontSize: "30px", opacity: 0.82, maxWidth: "820px" }}>
          Small-batch coffee, pour-over bar, and a Seattle hearth to gather.
        </div>
      </div>
    ),
    size,
  );
}
