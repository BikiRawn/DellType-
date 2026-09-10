import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { FaqList } from "@/components/ui/faq";
import { Reveal } from "@/components/animations/reveal";
import { ArrowRightIcon } from "@/components/ui/icons";
import { caseStudies, posts } from "@/data/posts";
import { generalFaqs } from "@/data/faqs";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Resources",
  description:
    "The DellType resource hub — blog, case studies, documentation, guides, and answers to the questions teams ask while evaluating agent automation for lending.",
  path: "/resources",
});

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

const hub = [
  { title: "Blog", href: "/resources/blog", body: "Perspectives on lending automation, AI agents, and operational excellence." },
  { title: "Case Studies", href: "/resources/case-studies", body: "How lenders deploy DellType and the results they see." },
  { title: "Documentation", href: "/resources#docs", body: "Integration guides, API reference, and policy configuration." },
  { title: "Guides", href: "/resources#docs", body: "Playbooks for rolling agents out one workflow at a time." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Everything you need to evaluate DellType"
        description="Read how teams roll out agent automation, dig into the docs, or jump to the answers to common questions."
      />

      {/* Hub */}
      <Section className="!pt-10">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hub.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i}>
              <Card interactive as="article" className="flex h-full flex-col gap-3">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                <Link
                  href={item.href}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  Open <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Latest from the blog */}
      <Section id="docs" className="bg-muted/30" aria-labelledby="blog-heading">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading id="blog-heading" align="left" eyebrow="Blog" title="Latest writing" />
          <Link
            href="/resources/blog"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline sm:inline-flex"
          >
            All posts <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i}>
              <Card as="article" className="flex h-full flex-col gap-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="text-base font-semibold leading-snug">{post.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Case studies */}
      <Section aria-labelledby="cs-heading">
        <SectionHeading
          id="cs-heading"
          eyebrow="Case studies"
          title="Results from real lending teams"
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {caseStudies.map((study, i) => (
            <Reveal as="li" key={study.slug} delay={i}>
              <Card as="article" className="flex h-full flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {study.company}
                </p>
                <h3 className="text-lg font-semibold tracking-tight">{study.headline}</h3>
                <p className="mt-auto text-sm font-medium text-muted-foreground">{study.result}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
        <Link
          href="/resources/case-studies"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          All case studies <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </Section>

      {/* FAQ */}
      <Section id="security" className="bg-muted/30" aria-labelledby="res-faq-heading">
        <SectionHeading id="res-faq-heading" eyebrow="FAQ" title="Common questions" />
        <FaqList items={generalFaqs} className="mx-auto mt-10 max-w-3xl" />
      </Section>
    </>
  );
}
