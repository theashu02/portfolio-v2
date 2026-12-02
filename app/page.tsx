import { portfolioData } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site-url";
import { HeroSection } from "@/components/sections/hero-section";
import { TechMarqueeSection } from "@/components/sections/tech-marquee-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { HighlightsSection } from "@/components/sections/highlights-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  const { site } = portfolioData;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: SITE_URL,
    email: site.email,
    telephone: site.phone,
    worksFor: {
      "@type": "Organization",
      name: "American Express",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Madan Mohan Malaviya University of Technology",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gurugram",
      addressRegion: "HR",
      addressCountry: "IN",
    },
    sameAs: site.sameAs,
    knowsAbout: portfolioData.techStack.map((item) => item.name),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HeroSection />
      <TechMarqueeSection />
      <SkillsSection />
      <HighlightsSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
