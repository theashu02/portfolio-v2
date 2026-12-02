import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = portfolioData.site.shortTitle;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { site } = portfolioData;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1220",
          color: "#F8FAFC",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "0px",
                backgroundColor: "#2563EB",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              {site.monogram}
            </div>
            <span style={{ fontSize: "26px", fontWeight: 700 }}>{site.name}</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#111827",
              border: "1px solid #1E293B",
              borderRadius: "0px",
              padding: "10px 22px",
              fontSize: "20px",
              color: "#06B6D4",
              fontWeight: 600,
            }}
          >
            {site.role}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              lineHeight: 1.04,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#F8FAFC",
              maxWidth: "960px",
            }}
          >
            Distributed systems, cloud backends, and AI applications.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#94A3B8",
              maxWidth: "940px",
            }}
          >
            American Express · ex-GTMVantage · TypeScript, Python, Golang, GCP &amp; AWS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1E293B",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#94A3B8",
          }}
        >
          <span>{site.canonicalUrl.replace("https://", "")}</span>
          <span style={{ color: "#06B6D4", fontWeight: 700 }}>{site.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
