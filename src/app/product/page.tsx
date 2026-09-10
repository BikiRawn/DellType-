import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { ArrowRightIcon, CheckBadgeIcon, LockIcon } from "@/components/ui/icons";
import {
  analyticsPoints,
  architectureLayers,
  capabilities,
  howItWorks,
  productIntegrations,
  securityPoints,
} from "@/data/product";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Product",
  description:
    "How DellType works: an AI workforce for lending operations that runs inside your existing stack — document processing, underwriting support, compliance monitoring, workflow automation, analytics, and enterprise security.",
  path: "/product",
});

export default function ProductPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product"
        title="The platform behind modern lending operations"
        description="DellType is an AI workforce that runs inside your existing systems — structuring documents, supporting underwriters, monitoring compliance, and keeping the pipeline moving, with a human in the loop wherever you want one."
      >
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            Book a demo <ArrowRightIcon className="h-4 w-4" />
          </Button>
          <Button href="/agents" variant="secondary" size="lg">
            Explore the agents
          </Button>
        </div>
      </PageHeader>

      {/* How it works */}
      <Section aria-labelledby="how-heading">
        <SectionHeading
          id="how-heading"
          eyebrow="How it works"
          title="Live in weeks, not quarters"
          description="No rip-and-replace. Connect your stack, encode your policy once, and put agents to work one workflow at a time."
        />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i}>
              <Card className="flex h-full flex-col gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary text-sm font-semibold text-secondary-foreground">
                  {i + 1}
                </span>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* AI workforce / architecture */}
      <Section className="bg-muted/30" aria-labelledby="arch-heading">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading
            id="arch-heading"
            align="left"
            eyebrow="AI workforce"
            title={
              <>
                One control plane for your{" "}
                <span className="font-serif italic text-primary">whole pipeline</span>
              </>
            }
            description="Agents do the work. The control plane is where you set policy, assign agents to workflows, and watch every action — explainable and logged."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {architectureLayers.map((layer, i) => (
              <Reveal as="li" key={layer.name} delay={i}>
                <Card className="flex h-full flex-col gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <layer.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold">{layer.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {layer.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* Capabilities */}
      <Section aria-labelledby="cap-heading">
        <SectionHeading
          id="cap-heading"
          eyebrow="Capabilities"
          title="What the platform does"
          description="Each capability is powered by specialized agents and configured to your policy."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {capabilities.map((cap, i) => (
            <Reveal as="li" key={cap.slug} delay={i % 2}>
              <Card className="flex h-full flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <cap.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{cap.name}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
                <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  {cap.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm text-muted-foreground">
                      <CheckBadgeIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Integrations */}
      <Section id="integrations" className="bg-muted/30" aria-labelledby="int-heading">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            align="left"
            id="int-heading"
            eyebrow="Integrations"
            title="Works with the systems you already run"
            description="Bidirectional connectors read and write to your LOS, CRM, data providers, and document stores. If it has an API, we can connect it."
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2">
            {productIntegrations.map((integration) => (
              <li
                key={integration.name}
                className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3"
              >
                <span className="text-sm font-medium">{integration.name}</span>
                <span className="text-xs text-muted-foreground">{integration.category}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Analytics */}
      <Section aria-labelledby="analytics-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            align="left"
            id="analytics-heading"
            eyebrow="Analytics & reporting"
            title="See what your operation is actually doing"
            description="Every agent action is measured. Track throughput, accuracy, cost per file, and where files get stuck — then export it for leadership and audit."
          />
          <ul className="flex flex-col gap-3">
            {analyticsPoints.map((point) => (
              <li
                key={point}
                className="flex gap-3 rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground shadow-soft"
              >
                <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Security */}
      <Section className="bg-muted/30" aria-labelledby="sec-heading">
        <SectionHeading
          id="sec-heading"
          eyebrow="Security & reliability"
          title="Built for regulated lenders"
          description="The controls, isolation, and transparency a compliance team expects — with the audit trail to prove it."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {securityPoints.map((point, i) => (
            <Reveal as="li" key={point.title} delay={i}>
              <Card className="flex h-full flex-col gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                  <point.icon className="h-5 w-5" />
                </span>
                <h3 className="font-semibold">{point.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {point.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <LockIcon className="h-4 w-4 text-primary" />
          Full security documentation available under NDA.{" "}
          <Link href="/contact" className="font-medium text-primary hover:underline">
            Request it
          </Link>
        </p>
      </Section>

      {/* CTA */}
      <Section aria-labelledby="product-cta-heading">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-secondary via-background to-accent/20 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="dotted-bg pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <h2
              id="product-cta-heading"
              className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              See the platform on your own files
            </h2>
            <p className="text-pretty text-muted-foreground sm:text-lg">
              We&apos;ll run a workflow of yours through DellType in a working session — no slideware.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                Book a demo <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button href="/pricing" variant="secondary" size="lg">
                View pricing
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
