import type { Benefit, Metric } from "@/types";
import { BoltIcon, SparkIcon, TrendIcon } from "@/components/ui/icons";

export const benefits: Benefit[] = [
  {
    title: "Work Smarter",
    description:
      "Automate repetitive tasks and workflows so your team can focus on higher-value work.",
    icon: SparkIcon,
  },
  {
    title: "Move Faster",
    description:
      "Turn manual processes into intelligent workflows that operate with speed and consistency.",
    icon: BoltIcon,
  },
  {
    title: "Scale With Confidence",
    description:
      "Handle more work without adding unnecessary operational complexity.",
    icon: TrendIcon,
  },
];

/** Illustrative product messaging — not verified customer statistics. */
export const resultMetrics: Metric[] = [
  { value: "10x", label: "Faster Workflows", target: 10, suffix: "x" },
  { value: "60%", label: "Less Manual Work", target: 60, suffix: "%" },
  { value: "24/7", label: "Always-On Automation" },
];
