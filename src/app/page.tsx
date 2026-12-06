import type { Metadata } from "next";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { getValidatedSiteOrigin } from "@/lib/site-url";

const homeTitle = "Santhosh Kumar S — Software Engineer";
const homeDescription =
  "Software engineer building full-stack web applications, e-commerce storefronts, multi-vendor marketplaces, and booking platforms for freelance and client projects.";

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: homeDescription,
  ...(getValidatedSiteOrigin() ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}
