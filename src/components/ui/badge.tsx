import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

/** Small uppercase label that precedes section headings. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.16em] text-primary",
        className,
      )}
    >
      {children}
    </p>
  );
}
