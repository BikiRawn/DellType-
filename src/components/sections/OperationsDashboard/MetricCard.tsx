"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import type { IconComponent } from "@/types";

export interface MetricCardProps {
  label: string;
  value: string;
  trend: string;
  icon: IconComponent;
  variants?: Variants;
  className?: string;
}

export function MetricCard({
  label,
  value,
  trend,
  icon: Icon,
  variants,
  className,
}: MetricCardProps) {
  return (
    <motion.div
      variants={variants}
      className={cn(
        "rounded-2xl border border-border bg-card p-4 transition-shadow duration-200 hover:shadow-[0_4px_18px_hsl(var(--foreground)/0.07)] sm:p-[1.15rem]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[13px] font-medium text-muted-foreground sm:text-sm">
          {label}
        </span>
        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      </div>
      <p className="mt-1.5 text-[1.6rem] font-semibold leading-tight tracking-tight text-foreground sm:text-[1.7rem]">
        {value}
      </p>
      <p className="mt-1 text-xs font-medium text-primary">{trend}</p>
    </motion.div>
  );
}
