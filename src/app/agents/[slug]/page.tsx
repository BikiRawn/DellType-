import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/sections/cta-section";
import { ArrowRightIcon, CheckBadgeIcon } from "@/components/ui/icons";
import { agents } from "@/data/agents";
import { createMetadata } from "@/lib/metadata";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) return createMetadata({ title: "Agent not found", path: `/agents/${slug}` });
  return createMetadata({
    title: agent.name,
    description: agent.summary ?? agent.description,
    path: `/agents/${slug}`,
  });
}

export default async function AgentDetailPage({ params }: Params) {
  const { slug } = await params;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) notFound();

  const others = agents.filter((a) => a.slug !== slug).slice(0, 4);
  const capabilities = agent.capabilities ?? [];

  return (
    <>
      <PageHeader
        eyebrow="Agent"
        title={agent.name}
        description={agent.summary ?? agent.description}
      >
        <Button href="/contact" size="lg" className="mt-2">
          Book a demo <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </PageHeader>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            {capabilities.length > 0 ? (
              <div>
                <h2 className="text-xl font-semibold tracking-tight">What it does</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {capabilities.map((cap) => (
                    <li key={cap} className="flex gap-3 text-sm text-muted-foreground">
                      <CheckBadgeIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {agent.example ? (
              <div>
                <h2 className="text-xl font-semibold tracking-tight">Example workflow</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {agent.example}
                </p>
              </div>
            ) : null}

            {agent.outcomes ? (
              <div>
                <h2 className="text-xl font-semibold tracking-tight">Outcomes</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {agent.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="rounded-xl border border-border bg-card p-4 text-sm font-medium text-muted-foreground shadow-soft"
                    >
                      {outcome}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <Card className="h-fit">
            <h2 className="text-sm font-semibold">Other agents</h2>
            <ul className="mt-4 space-y-3">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/agents/${other.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <other.icon className="h-4 w-4 text-primary" />
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/agents"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              All agents <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Card>
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
