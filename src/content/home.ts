import { siteConfig, type SocialLink } from "@/content/site";

export type HeroPillarIcon = "layers" | "shopping-bag" | "database" | "terminal";

export interface HeroPillar {
  id: string;
  code: string;
  icon: HeroPillarIcon;
  title: string;
  description: string;
}

export interface EngineeringPrinciple {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface ProcessStage {
  id: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

export const heroContent = {
  statusBadge: "Available for Freelance Projects",
  locationLabel: "",
  buildLabel: "FULL-STACK ENGINEERING",
  roleLabel: "FREELANCE & CLIENT WORK",
  eyebrow: `Santhosh — ${siteConfig.professionalTitle}`,
  headline: "Let's build something that moves your business forward.",
  headlineLead: "Let's build something that",
  headlineAccent: "moves your business forward.",
  intro:
    "I turn ideas into beautiful, useful digital experiences that help businesses grow.",
  primaryCta: {
    label: "View Selected Work",
    href: "/#projects",
  },
  secondaryCta: {
    label: "Discuss a Project",
    href: "/#contact",
  },
  pillars: [
    {
      id: "full-stack",
      code: "PILLAR_01",
      icon: "layers",
      title: "Full-Stack Systems",
      description:
        "End-to-end applications built with clean separation between UI components and backend controllers.",
    },
    {
      id: "commerce-bookings",
      code: "PILLAR_02",
      icon: "shopping-bag",
      title: "Commerce & Bookings",
      description:
        "Transactional storefronts, dynamic inventory handling, cart checkouts, and calendar scheduling.",
    },
    {
      id: "data-modeling",
      code: "PILLAR_03",
      icon: "database",
      title: "Data Modeling",
      description:
        "Normalized schema design, relational integrity, migrations, and deterministic queries.",
    },
    {
      id: "maintainable-code",
      code: "PILLAR_04",
      icon: "terminal",
      title: "Maintainable Code",
      description:
        "Strict types, accessible markup, documented APIs, and reliable deployment pipelines.",
    },
  ] satisfies HeroPillar[],
} as const;

export const aboutContent = {
  sectionId: "about",
  titleId: "about-title",
  eyebrow: "A LITTLE ABOUT ME",
  headlineLead: "Creative",
  headlineAccent: "Thinker.",
  subheadline: "Independent Product Builder.",
  title: "Engineering Principles",
  description:
    "I'm Santhosh Kumar S, a Computer Science student and software developer interested in building practical web applications and solving real-world business problems through technology.",
  portraitBadge: "SANTHOSH KUMAR S // SOFTWARE ENGINEER",
  portraitPlaceholderLabel: "Portrait frame ready for photography",
  locationHeading: "Work Model",
  locationValue: "",
  workModelSummary:
    "Available for freelance and independent client projects — handling full-stack architecture, implementation, and production deployment directly.",
  linksHeading: "Technical Links",
  links: siteConfig.socialLinks satisfies readonly SocialLink[],
  approachEyebrow: "PROVEN TECH FIRST",
  approachTitle: "Software Development as an Engineering Discipline",
  approachBody:
    "I’m Santhosh. I turn ideas into thoughtful digital experiences that solve real problems. I work with businesses to create websites and digital products that look great, work smoothly and make everyday tasks easier.",
  editorialStatements: [
    {
      statement: "Understand before building.",
      detail:
        "I take time to understand your goals, your customers and what your business really needs.",
    },
    {
      statement: "Keep things simple.",
      detail:
        "I focus on clear designs and easy-to-use experiences without unnecessary complexity.",
    },
    {
      statement: "Build for the future.",
      detail:
        "I create dependable digital products designed to grow alongside your business.",
    },
  ],
  principles: [
    {
      id: "clarity",
      code: "01 // CLARITY",
      title: "Clarity Over Complexity",
      description:
        "Following a Proven Tech First approach, I choose battle-tested foundational tools that solve immediate project needs without operational fragility.",
    },
    {
      id: "reliability",
      code: "02 // RELIABILITY",
      title: "Reliability Over Shortcuts",
      description:
        "Guaranteed schema consistency, validation at both front and back edges, and error states that explain reality.",
    },
    {
      id: "security",
      code: "03 // SECURITY",
      title: "Security by Design",
      description:
        "Server-side authorization, parameterized queries, input validation, and safe handling of sensitive operational data.",
    },
    {
      id: "maintainability",
      code: "04 // MAINTAINABILITY",
      title: "Maintainability Matters",
      description:
        "Clear separation of concerns, readable codebases, and straightforward architecture built for long-term upkeep.",
    },
    {
      id: "improvement",
      code: "05 // IMPROVEMENT",
      title: "Continuous Improvement",
      description:
        "Iterative verification, edge-case testing, and refining system behavior based on real-world usage.",
    },
  ] satisfies EngineeringPrinciple[],
  explorationHeading: "Current Engineering Exploration",
  explorationBody:
    "Focusing on full-stack web applications, relational data modeling, e-commerce workflows, and maintainable frontend architecture.",
} as const;

export const processContent = {
  sectionId: "process",
  titleId: "process-title",
  eyebrow: "HOW WE WORK TOGETHER",
  title: "From first idea to final launch.",
  description:
    "Every great project starts with a conversation. Here's how we'll turn your idea into something real.",
  stages: [
    {
      id: "phase-01",
      phase: "01",
      title: "Let's Talk",
      description:
        "We start by understanding your idea, your business and what you want to achieve.",
      deliverable: "WHAT YOU GET: A clear project direction",
    },
    {
      id: "phase-02",
      phase: "02",
      title: "Plan It Together",
      description:
        "We shape your ideas into a clear plan, deciding what needs to be built and how it should work.",
      deliverable: "WHAT YOU GET: A project plan and clear priorities",
    },
    {
      id: "phase-03",
      phase: "03",
      title: "Bring It to Life",
      description:
        "I turn the plan into a working website or digital product, keeping you updated along the way.",
      deliverable: "WHAT YOU GET: A working first version",
    },
    {
      id: "phase-04",
      phase: "04",
      title: "Make It Better",
      description:
        "We review the result, test everything and make improvements before launch.",
      deliverable: "WHAT YOU GET: A polished, tested product",
    },
    {
      id: "phase-05",
      phase: "05",
      title: "Ready to Launch",
      description:
        "I prepare your product for launch and help make sure everything is ready to go.",
      deliverable: "WHAT YOU GET: A launched product and project handover",
    },
  ] satisfies ProcessStage[],
} as const;
