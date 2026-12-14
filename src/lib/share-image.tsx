import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

export async function createShareImage() {
  const iconSvg = await readFile(join(process.cwd(), "public", "vidfluencer-icon.svg"));
  const iconSource = `data:image/svg+xml;base64,${iconSvg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          gap: 64,
          overflow: "hidden",
          padding: "72px",
          backgroundColor: "#fbfaf7",
          color: "#0a0a0a",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 0, right: 0, width: 18, height: "100%", backgroundColor: "#4f46e5" }} />
        <div style={{ display: "flex", width: 245, height: 220, flex: "0 0 auto", alignItems: "center", justifyContent: "center" }}>
          <img src={iconSource} style={{ width: 220, height: 170 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          <div style={{ marginBottom: 9, color: "#4f46e5", fontSize: 17, fontWeight: 700, letterSpacing: 3 }}>UGC FOR AMBITIOUS BRANDS</div>
          <div style={{ fontSize: 61, fontWeight: 700, letterSpacing: -3, lineHeight: 1.04 }}>Top-tier UGC.</div>
          <div style={{ fontSize: 61, fontWeight: 700, letterSpacing: -3, lineHeight: 1.04 }}>Four languages.</div>
          <div style={{ color: "#4f46e5", fontSize: 61, fontWeight: 700, letterSpacing: -3, lineHeight: 1.04 }}>Zero agency fees.</div>
        </div>
      </div>
    ),
    shareImageSize,
  );
}
