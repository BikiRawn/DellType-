import Link from "next/link";
import type { Agent } from "@/types";
import { Card } from "@/components/ui/card";
import { ArrowRightIcon } from "@/components/ui/icons";

export function AgentCard({ agent }: { agent: Agent }) {
  const { icon: Icon, name, description, slug } = agent;
  return (
    <Card interactive as="article" className="flex flex-col gap-4">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-secondary-foreground">
        <Icon className="h-5 w-5" />
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <Link
        href={`/agents/${slug}`}
        className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        Learn more
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </Card>
  );
}
