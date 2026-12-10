import { siteConfig } from "@/content/site";

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  description: string;
  technicalFocus: string[];
}

export interface ServicesContent {
  sectionId: string;
  titleId: string;
  eyebrow: string;
  title: string;
  description: string;
  categories: ServiceCategory[];
  cta: {
    heading: string;
    description: string;
    label: string;
    href: string;
  };
}

export const servicesContent: ServicesContent = {
  sectionId: "services",
  titleId: "services-title",
  eyebrow: "WHAT I DO",
  title: "Let's bring your ideas to life.",
  description:
    "Whether you're starting something new or improving an existing business, I can help you create digital experiences that make a difference.",
  categories: [
    {
      id: "websites",
      code: "01",
      title: "Websites",
      description:
        "Beautiful, professional websites that introduce your business, build trust and help you reach more people.",
      technicalFocus: [
        "Business Websites",
        "Personal Websites",
        "Landing Pages",
      ],
    },
    {
      id: "online-stores",
      code: "02",
      title: "Online Stores",
      description:
        "Everything you need to take your business online and make selling products easier.",
      technicalFocus: [
        "Online Shops",
        "Product Catalogs",
        "E-Commerce",
      ],
    },
    {
      id: "business-platforms",
      code: "03",
      title: "Business Platforms",
      description:
        "Digital platforms that connect customers, manage services and make everyday business activities easier.",
      technicalFocus: [
        "Marketplaces",
        "Booking Platforms",
        "Service Platforms",
      ],
    },
    {
      id: "custom-solutions",
      code: "04",
      title: "Custom Solutions",
      description:
        "Have an idea that doesn't fit into a box? Let's create something that works around your business needs.",
      technicalFocus: [
        "Custom Applications",
        "Business Tools",
        "Unique Ideas",
      ],
    },
  ],
  cta: {
    heading: "Have a project in mind?",
    description: "Let's talk about what you want to build.",
    label: "Let's Talk",
    href: `mailto:${siteConfig.email}`,
  },
};
