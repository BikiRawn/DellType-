import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { MetricCard } from "@/components/ui/metric-card";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { resultMetrics } from "@/data/content";

const bars = [34, 46, 40, 58, 74, 100];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export function ResultsSection() {
  return (
    <Section aria-labelledby="results-heading">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Card className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Tasks Automated</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight">12,480</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-primary">
                ↑ 42%
              </span>
            </div>

            <figure className="mt-7">
              <div
                className="flex h-44 items-end gap-2 sm:h-52 sm:gap-2.5"
                aria-hidden="true"
              >
                {bars.map((h, i) => (
                  <div
                    key={months[i]}
                    className={cn(
                      "min-h-[6px] flex-1 rounded-t-md bg-gradient-to-t",
                      i === bars.length - 1
                        ? "from-primary/60 to-primary"
                        : "from-primary/25 to-primary/50",
                    )}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <figcaption className="mt-2.5 flex gap-2 border-t border-border pt-2.5 sm:gap-2.5">
                {months.map((m) => (
                  <span
                    key={m}
                    className="flex-1 text-center text-[11px] text-muted-foreground"
                  >
                    {m}
                  </span>
                ))}
              </figcaption>
            </figure>
          </Card>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            id="results-heading"
            align="left"
            eyebrow="Real impact"
            title={
              <>
                More work done.{" "}
                <span className="font-serif italic text-primary">Less work to manage.</span>
              </>
            }
            description="DellType helps teams automate operations, reduce manual effort, and create faster, more consistent workflows."
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {resultMetrics.map((metric, i) => (
              <Reveal key={metric.label} delay={i}>
                <MetricCard metric={metric} />
              </Reveal>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/70">
            Illustrative of what intelligent automation makes possible.
          </p>
        </div>
      </div>
    </Section>
  );
}
