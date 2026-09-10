import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/animations/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { ArrowRightIcon } from "@/components/ui/icons";
import { useCases } from "@/data/use-cases";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Use Cases",
  description:
    "How lending and financial-services teams put DellType agents to work — lending operations, loan processing, underwriting, document verification, compliance, and customer operations.",
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Use cases"
        title="Built for the work that runs your business"
        description="Each use case follows the same shape: the problem teams live with, how DellType agents change it, the workflow, and the business impact."
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {useCases.map((useCase, i) => (
            <Reveal as="li" key={useCase.slug} delay={i % 2}>
              <Card interactive as="article" className="flex h-full flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <useCase.icon className="h-5 w-5" />
                  </span>
                  <h2 className="text-lg font-semibold">{useCase.name}</h2>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {useCase.summary}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-border pt-4">
                  {useCase.impact.map((metric) => (
                    <span key={metric.label} className="text-sm">
                      <span className="font-semibold text-primary">{metric.value}</span>{" "}
                      <span className="text-muted-foreground">{metric.label}</span>
                    </span>
                  ))}
                </div>
                <Link
                  href={`/use-cases/${useCase.slug}`}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  Read the {useCase.name.toLowerCase()} breakdown
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>
      <CtaSection />
    </>
  );
}
