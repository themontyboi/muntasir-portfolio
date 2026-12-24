import { ProfessionalBackground } from "@/components/sections/ProfessionalBackground";
import { Contact } from "@/components/sections/Contact";
import { Opening, ProjectIndex, MoreSoftware, ProcessNotes } from "@/components/personal/Portfolio";
import { Wrist, Cinema, Selected, ScrollEffects } from "@/components/personal/Exhibition";
import "@/components/personal/portfolio.css";
import { siteConfig } from "@/data/portfolio";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    "@id": `${siteConfig.url}/#person`,
    url: siteConfig.url,
    jobTitle: siteConfig.studioRole,
    worksFor: {
      "@type": "Organization",
      name: "Greeneyed Studios",
      url: siteConfig.studioUrl,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "Victoria",
      addressCountry: "Australia",
    },
    email: siteConfig.email,
    sameAs: [siteConfig.linkedinUrl, siteConfig.githubUrl],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "RMIT University",
      },
    ],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Australasian Academy of Higher Education",
    },
    knowsAbout: [
      "Cybersecurity",
      "IT support",
      "Security operations",
      "Secure application development",
      "Unity game development",
      "Local AI systems",
      "Interactive web applications",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <main id="main-content" className="personal">
        <ScrollEffects />
        <Opening />
        <Wrist />
        <Selected><MoreSoftware /></Selected>
        <Cinema />
        <ProjectIndex />
        <ProfessionalBackground />
        <ProcessNotes />
        <Contact />
      </main>
    </>
  );
}
