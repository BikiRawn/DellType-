import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/sections/cta-section";
import { ArrowRightIcon } from "@/components/ui/icons";
import { useCases } from "@/data/use-cases";
import { createMetadata } from "@/lib/metadata";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return useCases.map((useCase) => ({ slug: useCase.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  if (!useCase) return createMetadata({ title: "Use case not found", path: `/use-cases/${slug}` });
  return createMetadata({
    title: `${useCase.name} — Use Case`,
    description: useCase.summary,
    path: `/use-cases/${slug}`,
  });
}

export default async function UseCaseDetailPage({ params }: Params) {
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  if (!useCase) notFound();

  return (
    <>
      <PageHeader eyebrow="Use case" title={useCase.name} description={useCase.summary}>
        <Button href="/contact" size="lg" className="mt-2">
          Book a demo <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </PageHeader>

      <Section>
        <div className="mx-auto grid max-w-3xl gap-10">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">The problem</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{useCase.problem}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">How DellType helps</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{useCase.how}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">The workflow</h2>
            <ol className="mt-4 flex flex-col gap-3">
              {useCase.workflow.map((step, i) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-secondary text-sm font-semibold text-secondary-foreground">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Business impact</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {useCase.impact.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-border bg-card p-6 shadow-soft"
                >
                  <p className="text-3xl font-semibold tracking-tight text-primary">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
            <ul className="mt-6 flex flex-col gap-2">
              {useCase.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-2.5 text-sm text-muted-foreground">
                  <ArrowRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/use-cases"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            All use cases <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
