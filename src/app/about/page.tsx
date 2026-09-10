import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { CtaSection } from "@/components/sections/cta-section";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "DellType builds AI agents for a more efficient, open, and human lending industry. Learn about our mission and team.",
  path: "/about",
});

const values = [
  {
    title: "Operators first",
    body: "We build for the people running lending operations every day, not for a demo.",
  },
  {
    title: "Trust by design",
    body: "Every agent action is auditable, explainable, and reversible.",
  },
  {
    title: "Human in the loop",
    body: "Agents handle the routine so your team can focus on judgment calls.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="AI agents for a more efficient, open, and human lending industry"
        description="We started DellType because lending operations deserve better than brittle scripts and endless headcount."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <h2 className="text-lg font-semibold">{value.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section id="careers" className="bg-muted/30">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Careers</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            We&apos;re a small, senior team hiring across engineering, ML, and go-to-market.
            Reach out at{" "}
            <a href="mailto:careers@delltype.com" className="text-primary hover:underline">
              careers@delltype.com
            </a>
            .
          </p>
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
