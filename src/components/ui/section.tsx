import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  /** Render without the inner Container when a section needs full-bleed layout. */
  bleed?: boolean;
  children: ReactNode;
  "aria-labelledby"?: string;
}

export function Section({
  id,
  className,
  containerClassName,
  bleed = false,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 sm:py-20 lg:py-28", className)}
      {...rest}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}
