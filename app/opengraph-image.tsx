import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "DO DO I · Skincare coreano original SKIN1004 en Colombia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoData = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F6F3EF",
          color: "#1C1B19",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* ImageResponse uses a plain img element */}
          <img src={logoSrc} height={48} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 920,
            }}
          >
            Skincare coreano original SKIN1004 en Colombia
          </div>
          <div style={{ fontSize: 28, color: "#8C8279", maxWidth: 860 }}>
            Productos 100% originales · Enviados por DO DO I
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#8C8279" }}>
          www.dodoiskin.com · Envíos a toda Colombia
        </div>
      </div>
    ),
    { ...size }
  );
}
