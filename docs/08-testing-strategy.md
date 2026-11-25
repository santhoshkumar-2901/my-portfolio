# 08 Testing and Verification Strategy

## 1. Quality goals

The portfolio must be functionally correct, responsive, accessible, content-accurate, and deployable. Test effort should focus on user-visible and business-critical paths rather than chasing a single aggregate score.

## 2. Test layers

### Static checks
- Lint.
- Type-check.
- Formatting check if configured.
- Production build/static export.
- Dependency audit with reviewed findings.

### Unit tests
Use for logic with meaningful edge cases, such as:
- Content parsing and validation.
- URL construction and link classification.
- Form validation helpers.
- Metadata generation.
- Reusable UI logic.

Do not add tests that merely duplicate implementation details or assert trivial markup without value.

### Integration tests
Verify interactions between components and services:
- Navigation and route links.
- Project content loading and missing/invalid content behavior.
- Contact-form request construction and response handling.
- Error, loading, empty, and success states.

Mock external services for deterministic automated tests; retain a separate end-to-end test against the real configured contact provider before launch.

### End-to-end tests
Critical user journeys:
1. Open home page and navigate to Projects.
2. Open each published case study.
3. Navigate to Services and About.
4. Use contact links and submit the form where configured.
5. Verify invalid, successful, and failed form states.
6. Verify external project/profile links.

Do not submit repeated real messages to a production inbox during automated CI.

## 3. Responsive test matrix

At minimum:
- 360px
- 390px
- 768px
- 1024px
- 1280px
- 1440px

Check:
- No unintended horizontal scrolling.
- Navigation works with touch and keyboard.
- Text remains readable and does not overlap.
- Images retain intended proportions.
- Buttons and links are usable.
- Forms fit the viewport and show readable errors.
- Sticky/fixed elements do not obscure content.

## 4. Accessibility verification

Automated accessibility scan plus manual review:
- Keyboard-only navigation.
- Logical focus order and visible focus.
- Skip link and landmarks.
- Heading hierarchy.
- Accessible names and form labels.
- Error announcements and status messages.
- Contrast checks.
- Reduced-motion behavior.
- Screen-reader spot check on key journeys.

Automated tools cannot prove full WCAG conformance. Record manual checks and known exceptions.

## 5. Performance verification

- Measure representative pages using Lighthouse or equivalent.
- Check Core Web Vitals in field data when enough real traffic exists; do not fabricate field results.
- Optimize image payloads and font loading.
- Avoid unnecessary client-side JavaScript and third-party scripts.
- Check layout shift, blocking resources, and large assets.
- Record device profile, network conditions, page URL, date, and score.

The original target of Lighthouse 90+ across categories may be retained as an aspiration, but it is not a substitute for user-centric metrics or a universal pass/fail rule. Investigate regressions and document exceptions.

## 6. Test data and privacy

- Use synthetic test data.
- Never put real customer data, private emails, or production secrets in test fixtures.
- Keep test and production contact destinations separate.
- Avoid screenshots and logs that reveal personal data or credentials.

## 7. Failure handling

When a test fails:
1. Preserve the failure output.
2. Determine whether it is a product defect, test defect, environment issue, or external-service failure.
3. Do not delete or weaken the test simply to obtain a green build.
4. Fix the root cause or document an approved exception.
5. Re-run the failed test and relevant regression suite.

## 8. Verification report

For each phase/release, report exact commands, environment, pass/fail counts, skipped tests, flaky tests, manual checks, and unresolved risks. “Tested” without describing what ran is insufficient.
