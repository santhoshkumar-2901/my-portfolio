# 11 Portfolio Release Acceptance Criteria

This document is the final release gate. A checkbox is complete only when evidence exists.

## 1. Content integrity

- [ ] Positioning accurately describes the services offered.
- [ ] Every published project name and brand is approved for use.
- [ ] Project status is accurate (live, completed, in progress, prototype).
- [ ] Personal responsibilities are separated from team/client contributions.
- [ ] Technologies and features listed were actually used/implemented.
- [ ] Metrics include a source, timeframe, and measurement method.
- [ ] No fabricated testimonials, client logos, statistics, or claims.
- [ ] Screenshots, recordings, and live links are approved and sanitized.
- [ ] No unresolved `[PLACEHOLDER]` appears in public pages.

## 2. Information architecture and UX

- [ ] All approved routes exist and have useful content.
- [ ] Navigation works with mouse, touch, and keyboard.
- [ ] Every visible CTA has a clear working destination/action.
- [ ] Project cards link to the correct case studies.
- [ ] Empty, error, and unavailable states are handled.
- [ ] No dead links, placeholder buttons, or accidental duplicate pages.

## 3. Responsive behavior

- [ ] 360px and 390px mobile checks pass.
- [ ] 768px tablet check passes.
- [ ] 1024px, 1280px, and 1440px checks pass.
- [ ] No unintended horizontal overflow.
- [ ] Text, images, navigation, buttons, and forms remain usable.
- [ ] Browser zoom/text resizing do not break essential content.

## 4. Accessibility

- [ ] Semantic landmarks and heading hierarchy verified.
- [ ] Keyboard navigation and visible focus verified.
- [ ] Controls have accessible names.
- [ ] Forms have labels and understandable error/success messages.
- [ ] Contrast meets WCAG 2.2 AA target for applicable content.
- [ ] Informative images have meaningful alt text.
- [ ] Reduced-motion preference is respected.
- [ ] Automated scan findings reviewed.
- [ ] Manual keyboard and screen-reader spot checks recorded.

## 5. Functionality and tests

- [ ] Lint passes.
- [ ] Type-check passes.
- [ ] Unit/integration tests pass where configured.
- [ ] Critical E2E journeys pass.
- [ ] Production build/static export succeeds.
- [ ] Contact form delivery is verified end-to-end.
- [ ] Failure and validation states are tested.
- [ ] No tests were weakened or removed merely to obtain a passing result.

If a check is not applicable, document why. If it was not run, mark it “not verified,” not “pass.”

## 6. SEO and performance

- [ ] Unique metadata on indexable pages.
- [ ] Canonical URLs and social metadata are correct.
- [ ] Sitemap and robots rules are correct.
- [ ] No accidental `noindex` or blocked public routes.
- [ ] Images and fonts are optimized.
- [ ] Lighthouse results recorded with test conditions.
- [ ] Core Web Vitals field data is reported only when available.
- [ ] No known severe performance regression remains.

## 7. Security and privacy

- [ ] Public build contains no secrets or private files.
- [ ] Hosting security headers are verified in actual responses.
- [ ] Contact endpoint/provider has validation and abuse protection.
- [ ] Third-party scripts and data sharing are reviewed.
- [ ] Privacy notice matches actual data collection.
- [ ] External links and user-provided content are handled safely.
- [ ] Tokens and deployment permissions follow least privilege.
- [ ] Security checklist (`07-security-checklist.md`) reviewed.

## 8. Deployment

- [ ] Preview deployment reviewed.
- [ ] Production deployment approved by owner.
- [ ] HTTPS and canonical redirects work.
- [ ] Production smoke tests pass.
- [ ] Rollback procedure is documented.
- [ ] Domain, social links, and contact methods are correct.

## 9. Final sign-off

| Field | Record |
|---|---|
| Release version/commit | [Value] |
| Production URL | [Value] |
| Review date | [Date] |
| Reviewer | [Name/role] |
| Open critical issues | [None or list] |
| Accepted by owner | [Yes/No] |

A release is **not accepted** while any critical requirement is failed or unverified. Document approved exceptions explicitly, including owner, reason, risk, and follow-up date.

## Definition of a high-quality portfolio

A high-quality portfolio is not defined by a perfect Lighthouse score or a large number of pages. It earns trust through accurate claims, clear positioning, strong project evidence, accessible and responsive UX, reliable contact paths, sound engineering, and transparent limitations.
