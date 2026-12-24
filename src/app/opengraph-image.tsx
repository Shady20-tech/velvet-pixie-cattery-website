import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — TICA & CFA Registered Devon Rex & Sphynx`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(
    path.join(process.cwd(), "public", "brand", "velvet-pixie-logo-256.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F5",
          padding: "72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid #E8E2D9",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#5C3D4E",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={logoSrc} alt="" width={64} height={64} style={{ borderRadius: 4 }} />
            <span>Velvet Pixie Cattery</span>
          </div>
          <span style={{ color: "#6F665C" }}>TICA &amp; CFA Registered</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              lineHeight: 1.02,
              color: "#1E1B18",
              letterSpacing: -2,
              maxWidth: 900,
            }}
          >
            Devon Rex &amp; Sphynx, raised underfoot.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 26,
              color: "#6F665C",
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            Health-tested parents · Written health guarantee · A breeder who answers the email five
            years later.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#C6A77A",
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>velvetpixiecattery.com</span>
          <span style={{ color: "#6F665C" }}>Adoptions · Health · General</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
