export interface ContactContent {
  sectionId: string;
  titleId: string;
  eyebrow: string;
  title: string;
  description: string;
  availabilityHeading: string;
  availabilityStatus: string;
  availabilityItems: string[];
  ctaLabel: string;
  responseNote: string;
  directChannelHeading: string;
  locationHeading: string;
  socialHeading: string;
}

export const contactContent: ContactContent = {
  sectionId: "contact",
  titleId: "contact-title",
  eyebrow: "HAVE SOMETHING IN MIND?",
  title: "Let's make it happen.",
  description:
    "Have an idea, a project or just a question? I'd love to hear from you. Let's talk about what you're imagining and explore how we can bring it to life.",
  availabilityHeading: "Project Inquiries",
  availabilityStatus: "Available for Freelance Projects",
  availabilityItems: [
    "E-commerce storefronts and product catalog workflows",
    "Multi-vendor marketplaces and booking platforms",
    "Custom web applications with clear scope and direct engineering delivery",
  ],
  ctaLabel: "Let's Talk",
  responseNote: "Direct email to santhoshkumars2901@gmail.com",
  directChannelHeading: "Get in touch",
  locationHeading: "Location",
  socialHeading: "Find me online",
};
