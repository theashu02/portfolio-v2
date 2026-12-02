import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const size = {
  width: 180,
  height: 180,
};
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
          backgroundColor: "#1D4ED8",
          color: "#FFFFFF",
          fontSize: "76px",
          fontWeight: 700,
          letterSpacing: "-0.03em",
        }}
      >
        {portfolioData.site.monogram}
      </div>
    ),
    { ...size }
  );
}
