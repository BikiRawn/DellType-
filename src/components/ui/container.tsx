import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Enforces the site-wide 1500px content boundary with responsive gutters. */
export function Container({ as: Tag = "div", className, children }: ContainerProps) {
  return <Tag className={cn("container-page", className)}>{children}</Tag>;
}
