import type { Testimonial } from "@/types";
import { Card } from "@/components/ui/card";
import { StarIcon } from "@/components/ui/icons";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { quote, name, role, company, rating } = testimonial;
  return (
    <Card as="figure" className="flex h-full flex-col gap-6">
      <div className="flex items-center gap-1 text-accent" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: rating }).map((_, i) => (
          <StarIcon key={i} className="h-4 w-4" />
        ))}
      </div>
      <blockquote className="text-pretty text-base leading-relaxed text-foreground sm:text-lg">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 place-items-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground"
        >
          {name
            .split(" ")
            .map((p) => p[0])
            .join("")}
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">{name}</span>
          <span className="text-sm text-muted-foreground">
            {role}, {company}
          </span>
        </span>
      </figcaption>
    </Card>
  );
}
