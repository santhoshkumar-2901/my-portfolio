# 09 SEO and Performance Requirements

## 1. Search-engine fundamentals

For every indexable page:
- Unique, descriptive title.
- Useful meta description.
- One clear primary page heading.
- Descriptive URL/slug.
- Canonical URL pointing to the preferred public URL.
- Relevant internal links.
- Correct indexability.
- Social sharing metadata (Open Graph and appropriate card metadata).

Do not stuff keywords or generate repetitive metadata across pages.

## 2. Technical SEO

- [ ] `robots.txt` is valid and does not block required public pages/assets.
- [ ] XML sitemap contains canonical, indexable URLs only.
- [ ] Sitemap is reachable and references the canonical host.
- [ ] Redirects resolve to one preferred HTTPS host.
- [ ] No accidental `noindex` on intended public pages.
- [ ] No broken internal links or unintended duplicate routes.
- [ ] 404 page returns/behaves appropriately for the selected host and static-export configuration.
- [ ] Structured data is added only when the content genuinely qualifies and all fields are accurate.

Do not add fake ratings, reviews, organization details, job titles, or other structured-data claims.

## 3. Case-study SEO

- Use a meaningful project title and concise summary.
- Include original, permission-cleared screenshots.
- Provide descriptive image alt text.
- Explain actual project work in useful prose.
- Link related projects/services naturally.
- Avoid publishing confidential implementation details merely for search visibility.

## 4. Performance requirements

Prioritize user experience:
- Serve appropriately sized modern image formats where supported.
- Set image dimensions/aspect ratios to reduce layout shift.
- Lazy-load below-the-fold images when appropriate; do not lazy-load the primary hero image blindly.
- Use font subsets/weights intentionally and avoid unnecessary font downloads.
- Minimize client-side JavaScript and third-party scripts.
- Avoid expensive animation and layout thrashing.
- Use caching and compression supported by the deployment host.
- Check production output, not only the development server.

## 5. Core Web Vitals

Use these “good” field thresholds as the target when real-user data is available:
- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Evaluate at the 75th percentile where sufficient field data exists. A low-traffic new portfolio may not have enough data; state that limitation rather than presenting lab scores as field measurements.

## 6. Lighthouse

The original planning target is 90+ across Performance, Accessibility, Best Practices, and SEO. Treat this as a useful lab target, not a guarantee or the sole release criterion.

For repeatable comparisons:
- Use the same page, browser version, device profile, and throttling settings.
- Run multiple samples where practical.
- Record date and environment.
- Investigate meaningful regressions.
- Do not optimize scores by hiding content, disabling functionality, or weakening accessibility.

## 7. Search Console and monitoring

After launch:
- Verify the site in the relevant search-engine webmaster tool.
- Submit the sitemap.
- Monitor indexing, crawl errors, and manual actions.
- Review page titles and snippets in actual search results.
- Recheck important URLs after route or domain changes.

Search indexing and ranking are not guaranteed.
