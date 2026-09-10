import { Fragment } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq";
import { CheckBadgeIcon, CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { comparisonGroups, pricingTiers } from "@/data/pricing";
import { pricingFaqs } from "@/data/faqs";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Pricing",
  description:
    "Transparent pricing for DellType. Start with a pilot on one workflow, then add agents and volume as you automate more of your lending operation.",
  path: "/pricing",
});

function Cell({ value }: { value: string | boolean }) {
  if (value === true)
    return <CheckBadgeIcon className="mx-auto h-4 w-4 text-primary" aria-label="Included" />;
  if (value === false)
    return <CloseIcon className="mx-auto h-4 w-4 text-muted-foreground/40" aria-label="Not included" />;
  return <span className="text-muted-foreground">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Pricing that scales with your operation"
        description="Priced by active agents and monthly file volume. Start small, prove the value on real files, and expand — with no penalty for growing mid-cycle."
      />

      {/* Plans */}
      <Section className="!pt-10">
        <ul className="grid gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <li
              key={tier.name}
              className={cn(
                "flex flex-col gap-6 rounded-2xl border p-8 shadow-soft",
                tier.featured
                  ? "border-primary bg-card ring-1 ring-primary"
                  : "border-border bg-card",
              )}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">{tier.name}</h2>
                  {tier.featured ? (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
                      Most popular
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </div>
              <p className="flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight">{tier.price}</span>
                {tier.cadence ? (
                  <span className="text-sm text-muted-foreground">{tier.cadence}</span>
                ) : null}
              </p>
              <Button
                href="/contact"
                variant={tier.featured ? "primary" : "secondary"}
                className="w-full"
              >
                {tier.cta}
              </Button>
              <ul className="flex flex-col gap-3 border-t border-border pt-6">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm text-muted-foreground">
                    <CheckBadgeIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      {/* Comparison */}
      <Section className="bg-muted/30" aria-labelledby="compare-heading">
        <SectionHeading
          id="compare-heading"
          eyebrow="Compare plans"
          title="Every plan, feature by feature"
        />
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-muted/30 py-3 text-left font-semibold">
                  Feature
                </th>
                {pricingTiers.map((t) => (
                  <th key={t.name} className="px-4 py-3 text-center font-semibold">
                    {t.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonGroups.map((group) => (
                <Fragment key={group.group}>
                  <tr>
                    <td
                      colSpan={4}
                      className="border-t border-border pb-2 pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                    >
                      {group.group}
                    </td>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.feature}>
                      <td className="sticky left-0 z-10 bg-muted/30 border-t border-border py-3 pr-4 text-left text-muted-foreground">
                        {row.feature}
                      </td>
                      <td className="border-t border-border px-4 py-3 text-center">
                        <Cell value={row.starter} />
                      </td>
                      <td className="border-t border-border px-4 py-3 text-center">
                        <Cell value={row.growth} />
                      </td>
                      <td className="border-t border-border px-4 py-3 text-center">
                        <Cell value={row.enterprise} />
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* FAQ */}
      <Section aria-labelledby="pricing-faq-heading">
        <SectionHeading
          id="pricing-faq-heading"
          eyebrow="FAQ"
          title="Questions about pricing"
        />
        <FaqList items={pricingFaqs} className="mx-auto mt-10 max-w-3xl" />
      </Section>

      {/* Enterprise CTA */}
      <Section className="!pt-0">
        <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight">Need something custom?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Regulated lender, high volume, or private deployment? We&apos;ll put together a plan
            that fits — including a security and compliance review.
          </p>
          <Button href="/contact" size="lg" className="mt-6">
            Talk to sales
          </Button>
        </div>
      </Section>
    </>
  );
}
