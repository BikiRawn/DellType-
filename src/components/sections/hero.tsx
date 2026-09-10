"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, SparkIcon } from "@/components/ui/icons";

/* -------------------------------------------------------------------------- */
/*  Integration tiles (generic tool marks — represents "works with your stack") */
/* -------------------------------------------------------------------------- */

const tiles: { name: string; node: ReactNode }[] = [
  {
    name: "Grid",
    node: (
      <span className="grid grid-cols-2 gap-[3px]">
        <span className="h-2 w-2 bg-[#f25022]" />
        <span className="h-2 w-2 bg-[#7fba00]" />
        <span className="h-2 w-2 bg-[#00a4ef]" />
        <span className="h-2 w-2 bg-[#ffb900]" />
      </span>
    ),
  },
  {
    name: "Triangle",
    node: (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 22 20H2Z" className="fill-foreground" />
      </svg>
    ),
  },
  {
    name: "Orbit",
    node: (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285f4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z" />
        <path fill="#34a853" d="M12 22c2.7 0 4.9-.9 6.6-2.4l-3.2-2.5c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.7-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" />
        <path fill="#fbbc05" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9l3.3-2.6Z" />
        <path fill="#ea4335" d="M12 6.1c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.8 9.4 6.1 12 6.1Z" />
      </svg>
    ),
  },
  {
    name: "Panel",
    node: (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" fill="#5b6af0" />
        <path d="M9 9h6M9 12h6M9 15h4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Signal",
    node: (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="#da552f" />
        <path
          d="M10 7h3.2a2.8 2.8 0 0 1 0 5.6H10V17H8V7Zm2 3.9h1.2a1 1 0 0 0 0-2H12v2Z"
          fill="#fff"
        />
      </svg>
    ),
  },
];

/* -------------------------------------------------------------------------- */
/*  Floating side card                                                         */
/* -------------------------------------------------------------------------- */

function SideCard({
  side,
  label,
  headline,
  mark,
}: {
  side: "left" | "right";
  label: string;
  headline: string;
  mark: ReactNode;
}) {
  const isLeft = side === "left";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-[54%] z-0 hidden w-[300px] -translate-y-1/2 xl:block ${
        isLeft
          ? "-left-14 -rotate-[8deg] 2xl:left-16"
          : "-right-14 rotate-[8deg] 2xl:right-16"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: isLeft ? 0.5 : 0.7,
          ease: [0.21, 0.5, 0.28, 1],
        }}
        className={`rounded-[28px] border p-4 shadow-[0_30px_70px_-25px_rgba(30,20,60,0.35)] backdrop-blur-sm ${
          isLeft
            ? "border-primary/15 bg-primary/[0.12]"
            : "border-accent/25 bg-accent/[0.18]"
        }`}
      >
        <div className="h-14 w-2/3 rounded-2xl bg-foreground/[0.08]" />

        <div
          className={`relative z-10 my-4 rounded-2xl border border-border bg-background px-4 py-3 shadow-xl ${
            isLeft ? "-mx-6 -rotate-[5deg]" : "-mx-6 rotate-[5deg]"
          }`}
        >
          <p className="text-[10px] font-medium text-muted-foreground">{label}</p>
          <div className="mt-1 flex items-center gap-2 text-[15px] font-semibold">
            {mark}
            {headline}
          </div>
        </div>

        <div className="h-20 w-full rounded-2xl bg-foreground/[0.08]" />
      </motion.div>
    </div>
  );
}

const DotMark = ({ className = "" }: { className?: string }) => (
  <span className={`grid place-items-center rounded-md bg-foreground text-background ${className}`}>
    <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="12" r="1.6" fill="currentColor" />
      <circle cx="15" cy="12" r="1.6" fill="currentColor" />
    </svg>
  </span>
);

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

export function Hero() {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.5, 0.28, 1] } },
  };

  return (
    <section id="home" className="relative overflow-hidden" aria-labelledby="hero-heading">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-[-380px] h-[760px] w-[760px] -translate-x-1/2 rounded-full border border-foreground/[0.06]" />
        <div className="absolute left-1/2 top-[-300px] h-[600px] w-[600px] -translate-x-1/2 rounded-full border border-foreground/[0.05]" />
        <div className="absolute -bottom-40 -left-32 h-[460px] w-[460px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full bg-accent/25 blur-3xl" />
        <div className="dotted-bg absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
      </div>

      <SideCard
        side="left"
        label="Built for"
        headline="Better Operations"
        mark={<DotMark className="h-4 w-4" />}
      />
      <SideCard
        side="right"
        label="Powered by"
        headline="Intelligent Automation"
        mark={
          <span className="grid h-4 w-4 place-items-center rounded bg-primary text-primary-foreground">
            <SparkIcon className="h-3 w-3" />
          </span>
        }
      />

      <Container className="relative py-20 text-center sm:py-24 lg:py-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-3xl flex-col items-center gap-7"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground shadow-soft">
              <SparkIcon className="h-3.5 w-3.5 text-primary" />
              AI-Powered Business Operations
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={item}
            className="text-balance text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-[4.25rem]"
          >
            AI Agents That Move
            <br />
            Your Business <span className="font-serif italic">Forward</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Deploy intelligent AI agents that handle repetitive work, streamline
            operations, and help your team move faster — without adding unnecessary
            complexity.
          </motion.p>

          <motion.div variants={item} className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Book a Demo <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button href="/product" variant="secondary" size="lg" className="shadow-soft">
              Explore the Platform <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Integration tiles */}
        <motion.ul
          variants={item}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto mt-14 flex max-w-md flex-wrap items-center justify-center gap-3 sm:gap-4"
          aria-label="Connects with your tools"
        >
          {tiles.map((tile, i) => (
            <motion.li
              key={tile.name}
              animate={{ y: [0, i % 2 === 0 ? -8 : -14, 0] }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
              className="grid h-14 w-14 place-items-center rounded-2xl border border-border bg-card shadow-card"
            >
              {tile.node}
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
