import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { ArrowRightIcon, CheckBadgeIcon } from "@/components/ui/icons";
import { agents } from "@/data/agents";
import { createMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "AI Agents",
  description:
    "AI agents for every workflow — document processing, research, operations, support, analysis, and cross-tool workflow automation.",
  path: "/agents",
});

export default function AgentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Meet the agents"
        title="AI agents built for every workflow"
        description="Six specialized agents, each purpose-built for a kind of work. Deploy one or all of them — they share the same context, connections, and audit trail."
      >
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            Book a demo <ArrowRightIcon className="h-4 w-4" />
          </Button>
          <Button href="/product" variant="secondary" size="lg">
            How the platform works
          </Button>
        </div>
      </PageHeader>

      {/* Quick index */}
      <Section className="!py-10">
        <ul className="flex flex-wrap justify-center gap-2">
          {agents.map((agent) => (
            <li key={agent.slug}>
              <Link
                href={`#${agent.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <agent.icon className="h-4 w-4 text-primary" />
                {agent.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Detailed agent blocks */}
      {agents.map((agent, i) => (
        <Section
          key={agent.slug}
          id={agent.slug}
          className={cn("scroll-mt-20", i % 2 === 1 && "bg-muted/30")}
          aria-labelledby={`${agent.slug}-heading`}
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="flex flex-col gap-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                <agent.icon className="h-6 w-6" />
              </span>
              <h2
                id={`${agent.slug}-heading`}
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {agent.name}
              </h2>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                {agent.summary ?? agent.description}
              </p>
              {agent.outcomes ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {agent.outcomes.map((outcome) => (
                    <span
                      key={outcome}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {outcome}
                    </span>
                  ))}
                </div>
              ) : null}
              <Button href="/contact" variant="secondary" size="sm" className="mt-2 self-start">
                See it on your files <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex flex-col gap-5">
              {agent.capabilities ? (
                <Reveal>
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                    <h3 className="text-sm font-semibold">What it does</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {agent.capabilities.map((cap) => (
                        <li key={cap} className="flex gap-2.5 text-sm text-muted-foreground">
                          <CheckBadgeIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ) : null}
              {agent.example ? (
                <Reveal delay={1}>
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                    <h3 className="text-sm font-semibold">Example workflow</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {agent.example}
                    </p>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </div>
        </Section>
      ))}

      <CtaSection />
    </>
  );
}
