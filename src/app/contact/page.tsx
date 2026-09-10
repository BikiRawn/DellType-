import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { FaqList } from "@/components/ui/faq";
import { Reveal } from "@/components/animations/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactInfo } from "@/components/sections/contact-info";
import { contactFaqs } from "@/data/faqs";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: "Contact DellType | AI Agents & Automation" },
  description:
    "Talk to DellType about AI agents, workflow automation, and smarter business operations.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    title: "Contact DellType | AI Agents & Automation",
    description:
      "Talk to DellType about AI agents, workflow automation, and smarter business operations.",
  },
};

const steps = [
  {
    n: "01",
    title: "Tell us what you're solving",
    body: "Share your workflow, challenge, or idea.",
  },
  {
    n: "02",
    title: "We find the opportunity",
    body: "We'll identify where intelligent automation can create the most value.",
  },
  {
    n: "03",
    title: "Build what works",
    body: "We'll show you how DellType can fit into your existing operations.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact DellType"
        title={
          <>
            Let&apos;s build
            <br />
            <span className="font-serif italic text-primary">something smarter.</span>
          </>
        }
        description="Have a workflow you want to automate, a process you want to improve, or simply want to learn more about DellType? We'd love to hear from you."
      />

      {/* Main contact area */}
      <Section aria-labelledby="connect-heading">
        <h2 id="connect-heading" className="sr-only">
          Contact information and form
        </h2>
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
          <Reveal>
            <ContactInfo />
          </Reveal>
          <Reveal delay={1}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      {/* What happens next */}
      <Section className="bg-muted/30" aria-labelledby="next-heading">
        <SectionHeading
          id="next-heading"
          eyebrow="What happens next"
          title={
            <>
              A simple path from{" "}
              <span className="font-serif italic text-primary">idea to impact.</span>
            </>
          }
        />
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i}>
              <Card className="flex h-full flex-col gap-3">
                <span className="text-sm font-semibold text-primary">{step.n}</span>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </Card>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* FAQ */}
      <Section aria-labelledby="contact-faq-heading">
        <SectionHeading
          id="contact-faq-heading"
          eyebrow="Before you reach out"
          title="Questions people ask first"
        />
        <FaqList items={contactFaqs} className="mx-auto mt-10 max-w-3xl" />
      </Section>

      {/* Final CTA */}
      <CtaSection
        eyebrow="Get started"
        heading={
          <>
            Ready to make work{" "}
            <span className="font-serif italic text-primary">move faster?</span>
          </>
        }
        description="Let's explore what DellType can automate for your team."
        primary={{ label: "Book a Demo", href: "/contact" }}
        secondary={{ label: "Explore Product", href: "/product" }}
      />
    </>
  );
}
