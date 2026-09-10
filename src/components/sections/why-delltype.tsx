import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { OperationsDashboard } from "@/components/sections/OperationsDashboard/OperationsDashboard";
import { benefits } from "@/data/content";

export function WhyDellType() {
  return (
    <Section aria-labelledby="why-heading">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="why-heading"
            align="left"
            eyebrow="Why DellType"
            title={
              <>
                Built for the next generation of{" "}
                <span className="font-serif italic text-primary">work</span>
              </>
            }
            description="DellType helps teams automate repetitive work, simplify complex processes, and give people more time to focus on what actually matters."
          />
          <ul className="flex flex-col gap-6">
            {benefits.map((benefit, i) => (
              <Reveal as="li" key={benefit.title} delay={i} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-sm font-semibold text-secondary-foreground">
                  {`0${i + 1}`}
                </span>
                <div>
                  <h3 className="font-semibold">{benefit.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Button href="/product" variant="secondary" className="self-start">
            Explore the Platform <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>

        <OperationsDashboard />
      </div>
    </Section>
  );
}
