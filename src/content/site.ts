export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  brandMoniker: "SANTHOSH KUMAR S",
  ownerName: "Santhosh Kumar S",
  professionalTitle: "Software Engineer",
  availabilityLabel: "Available for Freelance Projects",
  locationLabel: "",
  email: "santhoshkumars2901@gmail.com",
  summary: "Software Engineer & Independent Product Builder.",
  copyright: "© 2026 Santhosh Kumar S",
  footerLabels: {
    directContactHeading: "Direct Contact",
    linksHeading: "Links",
    navigationHeading: "Navigation",
  },
  navItems: [
    { label: "Work", href: "/#projects" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
  headerNavItems: [
    { label: "Work", href: "/#projects" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
  socialLinks: [
    { label: "GitHub", href: "https://github.com/santhoshkumar-2901" },
  ] satisfies SocialLink[],
} as const;
