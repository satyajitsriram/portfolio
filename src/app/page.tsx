import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SkimGate } from "@/components/skim-mode";
import { RESUME } from "@/content/resume";
import { PROFILE, SKIM } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function personSchema() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${url}/#person`,
        name: PROFILE.name,
        url,
        image: `${url}/opengraph-image`,
        jobTitle: PROFILE.role,
        description: PROFILE.description,
        email: `mailto:${PROFILE.email}`,
        worksFor: { "@type": "Organization", name: PROFILE.company },
        address: {
          "@type": "PostalAddress",
          addressLocality: PROFILE.location.split(",")[0].trim(),
          addressRegion: PROFILE.location.split(",")[1]?.trim(),
          addressCountry: "US",
        },
        alumniOf: RESUME.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
        knowsAbout: [...SKIM.stack],
        sameAs: [PROFILE.linkedIn],
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: PROFILE.name,
        author: { "@id": `${url}/#person` },
      },
    ],
  };
}

export default function Page() {
  return (
    <>
      <JsonLd data={personSchema()} />
      <SkimGate>
        <HomePage />
      </SkimGate>
      <SiteFooter />
    </>
  );
}
