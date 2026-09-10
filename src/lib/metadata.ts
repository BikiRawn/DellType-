import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/constants";

interface PageMetaOptions {
  title?: string;
  description?: string;
  path?: string;
}

/**
 * Builds consistent, SEO-complete metadata for a page. Every route should call
 * this so titles, canonicals and social cards stay uniform as the site grows.
 */
export function createMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
}: PageMetaOptions = {}): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = title
    ? `${title} · ${SITE_NAME}`
    : `${SITE_NAME} — ${SITE_TAGLINE}`;

  return {
    // Only set `title` when a page provides one. Passing `title: undefined`
    // makes Next.js drop the root layout's `title.default`, leaving no <title>.
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
