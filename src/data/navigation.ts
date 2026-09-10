import type { IconComponent, NavItem } from "@/types";
import { SOCIAL_LINKS } from "@/lib/constants";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/ui/icons";

/** Primary navigation — every item is a real App Router route. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "Agents", href: "/agents" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { label: "Product", href: "/product" },
      { label: "Agents", href: "/agents" },
      { label: "Integrations", href: "/product#integrations" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/about#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Resources", href: "/resources" },
      { label: "Blog", href: "/resources/blog" },
      { label: "Case Studies", href: "/resources/case-studies" },
      { label: "Documentation", href: "/resources#docs" },
      { label: "Security", href: "/resources#security" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy", href: "/resources#privacy" },
      { label: "Terms", href: "/resources#terms" },
      { label: "Cookies", href: "/resources#cookies" },
    ],
  },
];

export const socialLinks: { label: string; href: string; icon: IconComponent }[] = [
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: LinkedInIcon },
  { label: "X", href: SOCIAL_LINKS.x, icon: XIcon },
  { label: "YouTube", href: SOCIAL_LINKS.youtube, icon: YouTubeIcon },
  { label: "GitHub", href: SOCIAL_LINKS.github, icon: GitHubIcon },
];
