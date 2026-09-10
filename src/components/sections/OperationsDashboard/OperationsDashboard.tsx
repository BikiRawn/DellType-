"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  BoltIcon,
  CheckBadgeIcon,
  ClockIcon,
  CoinsIcon,
  TrendIcon,
} from "@/components/ui/icons";
import { MetricCard, type MetricCardProps } from "./MetricCard";

const metrics: Omit<MetricCardProps, "variants">[] = [
  { label: "Tasks Automated", value: "1,248", trend: "+12% vs last week", icon: TrendIcon },
  { label: "Time Saved", value: "320 hrs", trend: "+19% vs last week", icon: ClockIcon },
  { label: "Operational Cost", value: "$18,400", trend: "+22% vs last week", icon: CoinsIcon },
  { label: "Accuracy", value: "99.4%", trend: "+0.8% vs last week", icon: CheckBadgeIcon },
];

const EASE = [0.21, 0.5, 0.28, 1] as const;

const root: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, staggerChildren: 0.09, delayChildren: 0.12 },
  },
};
const block: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, staggerChildren: 0.06 } },
};
const card: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export function OperationsDashboard({ className }: { className?: string }) {
  return (
    <motion.div
      variants={root}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={cn(
        "mx-auto w-full max-w-[820px] overflow-hidden rounded-[22px] border border-border bg-card text-card-foreground shadow-[0_1px_3px_hsl(var(--foreground)/0.04),0_18px_44px_hsl(var(--foreground)/0.07)]",
        className,
      )}
      role="img"
      aria-label="DellType operations dashboard: 1,248 tasks automated this week (up 12%), 320 hours saved, $18,400 operational cost, and 99.4% accuracy."
    >
      {/* Header */}
      <motion.header
        variants={block}
        className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3 p-5 sm:p-6"
      >
        <div>
          <p className="text-base font-semibold sm:text-lg">Good morning</p>
          <p className="mt-1 text-[13px] text-muted-foreground sm:text-sm">
            Your agents are working hard today.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">
          <BoltIcon className="h-3.5 w-3.5" />
          <span className="sm:hidden">Active</span>
          <span className="hidden sm:inline">Agents Active 24/7</span>
        </span>
      </motion.header>

      {/* Metric grid */}
      <motion.div
        variants={block}
        className="grid grid-cols-1 gap-3 border-t border-border p-5 sm:grid-cols-2 sm:gap-4 sm:p-6"
      >
        {metrics.map((m) => (
          <MetricCard key={m.label} variants={card} {...m} />
        ))}
      </motion.div>
    </motion.div>
  );
}
