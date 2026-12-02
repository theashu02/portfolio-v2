import { ImageResponse } from "next/og";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { portfolioData } from "@/data/portfolio";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export default async function CaseStudyOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  const { site } = portfolioData;

  const title = study?.title ?? site.shortTitle;
  const outcome = study?.outcome ?? site.description;
  const meta = study
    ? `${study.organization} · ${study.role} · ${study.timeline}`
    : site.role;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0F1A",
          color: "#E8EEF6",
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
          <span style={{ fontSize: "24px", fontWeight: 600 }}>{site.name}</span>
          <span
            style={{
              fontSize: "18px",
              color: "#5B8DEF",
              border: "1px solid #1E2A3C",
              padding: "8px 16px",
            }}
          >
            CASE STUDY
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "54px",
              lineHeight: 1.06,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#E8EEF6",
              maxWidth: "980px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#8B97A8",
              maxWidth: "940px",
            }}
          >
            {outcome}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1E2A3C",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#8B97A8",
          }}
        >
          <span>{meta}</span>
          <span style={{ color: "#5B8DEF" }}>
            {site.canonicalUrl.replace("https://", "")}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
