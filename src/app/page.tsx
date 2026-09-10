import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { WhyDellType } from "@/components/sections/why-delltype";
import { AgentsSection } from "@/components/sections/agents-section";
import { ResultsSection } from "@/components/sections/results-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaSection } from "@/components/sections/cta-section";
import { createMetadata } from "@/lib/metadata";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = createMetadata({ path: "/" });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  sameAs: [
    "https://www.linkedin.com/company/delltype",
    "https://x.com/delltype",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <TrustedBy />
      <WhyDellType />
      <AgentsSection />
      <ResultsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
