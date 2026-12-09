import { ImageResponse } from "next/og";
import { PROFILE } from "@/content/site";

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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f4f4f5 0%, #d4d4d8 55%, #a1a1aa 100%)",
          color: "#18181a",
          fontSize: 76,
          fontStyle: "italic",
          letterSpacing: "-0.04em",
        }}
      >
        {PROFILE.monogram}
      </div>
    ),
    size,
  );
}
