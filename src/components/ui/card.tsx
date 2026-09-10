import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  interactive?: boolean;
}

export function Card({ as: Tag = "div", className, children, interactive }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-soft",
        interactive &&
          "transition-all duration-300 hover:-translate-y-1 hover:shadow-card",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
