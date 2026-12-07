import { EngineeringProcess } from "@/components/studio/EngineeringProcess";
import { ProfessionalBackground } from "@/components/sections/ProfessionalBackground";
import { Contact } from "@/components/sections/Contact";
import { StudioHome } from "@/components/studio/StudioHome";
import { Hero } from "@/components/sections/Hero";
import { siteConfig } from "@/data/portfolio";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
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
      <main id="main-content">
        <Hero />
        <StudioHome />
        <EngineeringProcess />
        <ProfessionalBackground />
        <Contact />
      </main>
    </>
  );
}
