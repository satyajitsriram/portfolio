import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const fontDir = join(process.cwd(), "src/app/fonts/og");

type OgProps = { eyebrow: string; title: string; subtitle?: string };

export function renderOg({ eyebrow, title, subtitle }: OgProps) {
  const regular = readFileSync(join(fontDir, "Inter-400.ttf"));
  const medium = readFileSync(join(fontDir, "Inter-500.ttf"));
  const host = getSiteUrl().replace(/^https?:\/\//, "");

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
          background: "#ffffff",
          fontFamily: "Inter",
          color: "#18181a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 16,
                border: "1px solid #dadada",
                background: "linear-gradient(135deg, #f4f4f5 0%, #d4d4d8 55%, #a1a1aa 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 500,
                letterSpacing: "-0.04em",
              }}
            >
              {PROFILE.monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-0.02em" }}>{PROFILE.name}</div>
              <div style={{ fontSize: 22, color: "#6b7280" }}>{PROFILE.title}</div>
            </div>
          </div>
          <div style={{ fontSize: 22, color: "#9ca3af" }}>{host}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 24, fontWeight: 500, color: "#9ca3af" }}>{eyebrow}</div>
          <div
            style={{
              fontSize: title.length > 40 ? 62 : 72,
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ fontSize: 30, lineHeight: 1.35, color: "#4b5563", maxWidth: 960 }}>{subtitle}</div>
          ) : null}
        </div>

        <div
          style={{
            height: 6,
            borderRadius: 6,
            background: "linear-gradient(90deg, #c679c4, #fa3d1d, #ffb005, #e1e1fe, #0358f7)",
          }}
        />
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter", data: regular, style: "normal", weight: 400 },
        { name: "Inter", data: medium, style: "normal", weight: 500 },
      ],
    },
  );
}
