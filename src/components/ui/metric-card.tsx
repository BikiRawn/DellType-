import type { Metric } from "@/types";
import { CountUp } from "@/components/animations/count-up";

export function MetricCard({ metric }: { metric: Metric }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
        {metric.target != null ? (
          <CountUp target={metric.target} prefix={metric.prefix} suffix={metric.suffix} />
        ) : (
          metric.value
        )}
      </span>
      <span className="text-sm font-medium text-muted-foreground">{metric.label}</span>
    </div>
  );
}
