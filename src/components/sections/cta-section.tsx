import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { ArrowUpRightIcon } from "@/components/ui/icons";

interface CtaAction {
  label: string;
  href: string;
}

interface CtaSectionProps {
  eyebrow?: string;
  heading?: ReactNode;
  description?: string;
  primary?: CtaAction;
  secondary?: CtaAction;
}

const defaultHeading = (
  <>
    Ready to <span className="font-serif italic text-primary">work smarter?</span>
  </>
);

export function CtaSection({
  eyebrow = "Get started",
  heading = defaultHeading,
  description = "See what DellType can automate for your team.",
  primary = { label: "Book a Demo", href: "/contact" },
  secondary = { label: "Talk to Sales", href: "/contact" },
}: CtaSectionProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-28" aria-labelledby="cta-heading">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-secondary via-background to-accent/20 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="dotted-bg pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                {eyebrow}
              </p>
              <h2
                id="cta-heading"
                className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
              >
                {heading}
              </h2>
              <p className="text-pretty text-base text-muted-foreground sm:text-lg">
                {description}
              </p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Button href={primary.href} size="lg">
                  {primary.label} <ArrowUpRightIcon className="h-4 w-4" />
                </Button>
                <Button href={secondary.href} variant="secondary" size="lg">
                  {secondary.label} <ArrowUpRightIcon className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
