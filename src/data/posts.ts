export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
}

export const posts: Post[] = [
  {
    slug: "agents-vs-rpa-in-lending",
    title: "AI agents vs. RPA in lending operations",
    excerpt:
      "Why brittle rule-based automation stalls, and how agentic workflows handle real-world exceptions.",
    date: "2026-07-14",
    readingTime: "6 min read",
  },
  {
    slug: "measuring-automation-roi",
    title: "How to measure automation ROI in your loan pipeline",
    excerpt:
      "A practical framework for tracking turnaround time, cost-to-serve, and accuracy after deploying agents.",
    date: "2026-06-02",
    readingTime: "8 min read",
  },
  {
    slug: "keeping-humans-in-the-loop",
    title: "Keeping humans in the loop without slowing down",
    excerpt:
      "Designing escalation paths so your team reviews the decisions that matter and nothing else.",
    date: "2026-05-09",
    readingTime: "5 min read",
  },
];

export interface CaseStudy {
  slug: string;
  company: string;
  headline: string;
  result: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "finora",
    company: "Finora",
    headline: "Processing more loans, faster, with a smaller team",
    result: "80% faster document turnaround",
  },
  {
    slug: "harbor-lending",
    company: "Harbor Lending",
    headline: "From two-week onboarding to a full ops team overnight",
    result: "3x throughput per operations FTE",
  },
];
