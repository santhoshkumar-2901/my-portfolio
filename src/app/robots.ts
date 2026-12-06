import type { MetadataRoute } from "next";
import { getValidatedSiteOrigin } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const origin = getValidatedSiteOrigin();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}
