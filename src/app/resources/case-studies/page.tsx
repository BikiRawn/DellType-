import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { CtaSection } from "@/components/sections/cta-section";
import { caseStudies } from "@/data/posts";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Case Studies",
  description: "How lending teams deploy DellType agents and the operational results they see.",
  path: "/resources/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader eyebrow="Case studies" title="Results from real lending teams" />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <Card as="article" className="flex h-full flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {study.company}
                </p>
                <h2 className="text-xl font-semibold tracking-tight">{study.headline}</h2>
                <p className="mt-auto text-sm font-medium text-muted-foreground">{study.result}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <CtaSection />
    </>
  );
}
