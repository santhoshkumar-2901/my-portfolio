import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Hanken_Grotesk,
  JetBrains_Mono,
  Playfair_Display,
} from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getValidatedSiteUrl } from "@/lib/site-url";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const metadataBase = getValidatedSiteUrl() ?? undefined;

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: {
    default: "Santhosh Kumar S — Software Engineer",
    template: "%s | Santhosh Kumar S",
  },
  description:
    "Software engineer building full-stack web applications, e-commerce storefronts, multi-vendor marketplaces, and booking platforms for freelance and client projects.",
  openGraph: {
    siteName: "Santhosh Kumar S",
    type: "website",
    images: [
      {
        url: "/images/hero-collage-candidate.png",
        width: 1024,
        height: 1024,
        alt: "Santhosh Kumar S — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/hero-collage-candidate.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-surface font-body-md text-body-md text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-space-sm focus:left-space-sm focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-space-md focus:py-space-sm focus:font-label-caps focus:text-label-caps focus:text-on-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface"
        >
          Skip to main content
        </a>
        <Header />
        <main
          id="main-content"
          tabIndex={-1}
          className="min-h-[calc(100vh-20rem)] w-full bg-surface pt-20 focus:outline-none"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
