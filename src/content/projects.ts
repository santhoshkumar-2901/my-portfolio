import { axdoroCaseStudy } from "./project-details/axdoro";
import { bookDriverAnnaCaseStudy } from "./project-details/book-driver-anna";
import { topgudCaseStudy } from "./project-details/topgud";

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectWorkflow {
  title: string;
  need: string;
  behavior: string;
  technicalDecision: string;
  verification: string;
}

export interface ProjectArchitectureDecision {
  decision: string;
  optionsConsidered: string;
  chosenApproach: string;
  rationale: string;
}

export interface ProjectChallenge {
  problem: string;
  investigation: string;
  resolution: string;
  verification: string;
}

export interface ProjectTechCategory {
  category: string;
  items: string[];
}

export interface ProjectClientStory {
  aboutHeading: string;
  aboutBody: string[];
  detailsHeading: string;
  challengeEyebrow?: string;
  challengeHeading: string;
  challengeBody: string;
  builtEyebrow?: string;
  builtHeading: string;
  builtItems: Array<{
    title: string;
    description: string;
  }>;
  builtWithHeading: string;
  builtWith: string;
  resultEyebrow?: string;
  resultHeading: string;
  resultBody: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaLabel: string;
}

export interface ProjectCaseStudy {
  heroPrimaryCtaLabel?: string;
  heroLiveCtaLabel?: string;
  clientStory?: ProjectClientStory;
  overview?: string;
  problemContext?: string;
  roleSummary?: string;
  responsibilities?: {
    performed?: string[];
    excluded?: string[];
  };
  facts?: ProjectFact[];
  workflows?: ProjectWorkflow[];
  architectureDecisions?: ProjectArchitectureDecision[];
  challenges?: ProjectChallenge[];
  securityAndReliability?: string[];
  techCategories?: ProjectTechCategory[];
  outcomeNote?: string;
  limitationsAndFuture?: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ProjectItem {
  slug: string;
  indexLabel: string;
  statusLabel: string;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  stackTags: string[];
  ctaLabel: string;
  ctaHref: string;
  screenshotLabel: string;
  caseStudy: ProjectCaseStudy;
}

export const projectsSectionMeta = {
  eyebrow: "02 // SELECTED WORK",
  title: "Selected Applications",
  description:
    "Selected client web applications spanning e-commerce storefronts, multi-vendor marketplaces, and booking platforms.",
} as const;

export const projects: ProjectItem[] = [
  {
    slug: "topgud",
    indexLabel: "PROJECT 01",
    statusLabel: "LIVE & OPERATIONAL",
    name: "TopGud",
    category: "Multi-Vendor Online Marketplace",
    summary:
      "An online marketplace that brings multiple sellers and customers together, making it easier to discover products, manage stores and shop in one place.",
    highlights: [
      "Client project currently live and operational",
      "Full-stack React, Vite, and Express application with Tailwind CSS",
      "TiDB (MySQL) data layer, Cloudinary media, and Resend email integration",
    ],
    stackTags: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Express",
      "TiDB (MySQL)",
      "Cloudinary",
      "Vercel",
      "Render",
      "Resend",
    ],
    ctaLabel: "View Case Study",
    ctaHref: "/projects/topgud",
    screenshotLabel: "TopGud — Marketplace Preview",
    caseStudy: topgudCaseStudy,
  },
  {
    slug: "axdoro",
    indexLabel: "PROJECT 02",
    statusLabel: "LIVE & OPERATIONAL",
    name: "Axdoro",
    category: "Clothing & Online Store",
    summary:
      "A complete online clothing store where customers can explore products, choose their preferred styles and place orders with ease.",
    highlights: [
      "Client project currently live and operational",
      "Atomic checkout with deterministic PostgreSQL row locking, idempotency keys, and dynamic UPI QR configuration",
      "9-tab Admin Portal with staged Cloudinary media uploads, optimistic concurrency control, and append-only audit logs",
    ],
    stackTags: [
      "React 18",
      "TypeScript",
      "Express",
      "Neon (PostgreSQL)",
      "Tailwind CSS",
      "Cloudinary",
      "Vercel",
    ],
    ctaLabel: "View Case Study",
    ctaHref: "/projects/axdoro",
    screenshotLabel: "Axdoro — Storefront Preview",
    caseStudy: axdoroCaseStudy,
  },
  {
    slug: "book-driver-anna",
    indexLabel: "PROJECT 03",
    statusLabel: "IN PROGRESS",
    name: "Book Driver Anna",
    category: "Car & Van Booking Website",
    summary:
      "A website created for a Bengaluru-based transport business, helping customers explore available travel services and get in touch for bookings.",
    highlights: [
      "Live client booking platform for Bengaluru car and van transport",
      "Responsive frontend interface built with JavaScript and Tailwind CSS",
      "Relational booking data backed by TiDB (MySQL)",
    ],
    stackTags: [
      "JavaScript",
      "Tailwind CSS",
      "TiDB (MySQL)",
    ],
    ctaLabel: "View Case Study",
    ctaHref: "/projects/book-driver-anna",
    screenshotLabel: "Book Driver Anna — Booking Preview",
    caseStudy: bookDriverAnnaCaseStudy,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  slug: string,
): { previous: ProjectItem; next: ProjectItem } | undefined {
  if (projects.length === 0) {
    return undefined;
  }

  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return undefined;
  }

  const previous =
    projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  if (!previous || !next) {
    return undefined;
  }

  return { previous, next };
}
