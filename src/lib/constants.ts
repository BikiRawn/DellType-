export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://delltype.com";

export const SITE_NAME = "DellType";

export const SITE_DESCRIPTION =
  "DellType deploys intelligent AI agents that handle repetitive work, streamline operations, and help your team move faster — without adding unnecessary complexity.";

export const SITE_TAGLINE = "AI Agents That Move Your Business Forward";

/** Contact details — replace the placeholder address and tune the response
 *  window as needed; both surface on the /contact page. */
export const CONTACT_EMAIL = "hello@yourdomain.com";
export const CONTACT_RESPONSE_TIME = "1–2 business days";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/delltype",
  x: "https://x.com/delltype",
  youtube: "https://www.youtube.com/@delltype",
  github: "https://github.com/delltype",
} as const;
