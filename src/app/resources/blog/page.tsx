import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { posts } from "@/data/posts";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Blog",
  description: "Perspectives on lending automation, AI agents, and operational excellence from the DellType team.",
  path: "/resources/blog",
});

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

export default function BlogPage() {
  return (
    <>
      <PageHeader eyebrow="Blog" title="Notes on lending automation" />
      <Section>
        <ul className="mx-auto flex max-w-3xl flex-col divide-y divide-border">
          {posts.map((post) => (
            <li key={post.slug} className="py-8 first:pt-0">
              <article className="flex flex-col gap-2">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="text-xl font-semibold tracking-tight">{post.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
