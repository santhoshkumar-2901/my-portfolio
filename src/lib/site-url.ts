/**
 * Validates NEXT_PUBLIC_SITE_URL for production metadata, canonicals, sitemap, and robots.
 * Returns null when unset, malformed, localhost, or the example.com placeholder.
 */
export function getValidatedSiteUrl(): URL | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }

    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "example.com" ||
      host.endsWith(".example.com")
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function getValidatedSiteOrigin(): string | null {
  return getValidatedSiteUrl()?.origin ?? null;
}
