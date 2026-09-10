import { Eyebrow } from "@/components/ui/badge";
import { ChatIcon, LayersIcon, SparkIcon } from "@/components/ui/icons";
import { CONTACT_EMAIL } from "@/lib/constants";

const options = [
  {
    icon: SparkIcon,
    title: "Talk to Sales",
    body: "Explore how DellType can help your team automate more work.",
  },
  {
    icon: ChatIcon,
    title: "Email us",
    body: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: LayersIcon,
    title: "General inquiries",
    body: "Questions about DellType, partnerships, or anything else?",
  },
];

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-6">
      <Eyebrow>Let&apos;s connect</Eyebrow>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Tell us what you&apos;re working on.
      </h2>
      <p className="text-pretty leading-relaxed text-muted-foreground">
        Whether you&apos;re exploring AI automation, looking to streamline operations, or
        ready to deploy intelligent agents, our team can help you find the right approach.
      </p>

      <ul className="mt-2 flex flex-col gap-3">
        {options.map((opt) => {
          const inner = (
            <>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                <opt.icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{opt.title}</span>
                <span className="block text-sm text-muted-foreground">{opt.body}</span>
              </span>
            </>
          );
          return (
            <li key={opt.title}>
              {opt.href ? (
                <a
                  href={opt.href}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft transition-colors hover:border-primary/30"
                >
                  {inner}
                </a>
              ) : (
                <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
