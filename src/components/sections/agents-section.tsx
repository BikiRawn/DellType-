import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { AgentCard } from "@/components/ui/agent-card";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { agents } from "@/data/agents";

export function AgentsSection() {
  return (
    <Section className="bg-muted/30" aria-labelledby="agents-heading">
      <SectionHeading
        id="agents-heading"
        eyebrow="Meet the agents"
        title={
          <>
            AI agents for{" "}
            <span className="font-serif italic text-primary">every workflow</span>
          </>
        }
        description="From repetitive tasks to complex workflows, DellType agents handle the work behind the scenes so your team can focus on what matters most."
      />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent, i) => (
          <Reveal as="li" key={agent.slug} delay={i % 3}>
            <AgentCard agent={agent} />
          </Reveal>
        ))}
      </ul>
      <div className="mt-10 flex justify-center">
        <Button href="/agents" variant="secondary">
          Explore All Agents <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}
