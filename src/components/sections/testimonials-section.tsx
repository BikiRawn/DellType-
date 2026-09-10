import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <Section className="bg-muted/30" aria-labelledby="testimonials-heading">
      <SectionHeading
        id="testimonials-heading"
        eyebrow="What teams say"
        title={
          <>
            Built to make work feel{" "}
            <span className="font-serif italic text-primary">simpler</span>
          </>
        }
        description="See how modern teams are using intelligent automation to spend less time on repetitive work and more time creating impact."
      />
      <ul className="mt-14 grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, i) => (
          <Reveal as="li" key={testimonial.name} delay={i}>
            <TestimonialCard testimonial={testimonial} />
          </Reveal>
        ))}
      </ul>
      <p className="mt-8 text-center text-xs text-muted-foreground/70">
        Illustrative quotes shown for layout. Real customer stories coming soon.
      </p>
    </Section>
  );
}
