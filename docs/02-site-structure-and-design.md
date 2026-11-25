# 02 Site Structure and Design Specification

## 1. Information architecture

Recommended routes:

- `/` — Home
- `/projects` — Project index
- `/projects/[slug]` — Individual case study
- `/services` — Services and engagement scope
- `/about` — Background and working approach
- `/contact` — Contact methods/form

A separate contact page may be omitted if the home page has a complete and usable contact section. Do not create empty or duplicate pages solely to increase page count.

## 2. Home page section order

1. Header/navigation with clear primary contact action.
2. Hero: concise positioning, supporting line, primary and secondary actions.
3. Selected projects: up to three evidence-backed project cards.
4. Services: four concise service categories.
5. Working process: discovery, plan, build, review, release.
6. Engineering approach: AI-assisted, human-accountable, security-aware, test-led.
7. Contact call to action.
8. Footer: navigation, verified profile links, copyright, privacy link if applicable.

The “Currently” card is optional. Display it only if the status is accurate and maintained.

## 3. Project index and case study UX

Project cards should communicate:
- Project name or approved anonymized label.
- Project type.
- One-sentence problem/solution summary.
- Accurate status (live, completed, in progress, prototype).
- Relevant technology labels, limited to technologies actually used.
- Link to the case study and, when approved, the live project.

Case study pages should use the template in `03-case-study-template.md`. Keep long technical detail scannable with headings, diagrams, screenshots, and concise explanations.

## 4. Visual direction

Current direction from the original brief:
- Dark background: `#0F1115`.
- Light text.
- Teal accent: `#5EEAD4`.
- Rounded cards and generous spacing.
- System or Inter typography.

Treat these as initial design tokens, not an instruction to use low-contrast text or excessive card decoration. Validate all foreground/background combinations. Do not add extra accent colors without a design reason.

### Design tokens to define during Phase 2

- Color roles: page, surface, elevated surface, primary text, secondary text, border, accent, focus, success, warning, error.
- Typography: font family, scale, weights, line heights, readable line length.
- Spacing scale and content max-width.
- Border radius, shadow, and border conventions.
- Breakpoints based on content behavior, not device marketing labels.
- Focus, hover, active, disabled, loading, and error states.

## 5. Responsive requirements

Mobile-first implementation. At minimum verify:
- 360px narrow mobile.
- 390px common mobile.
- 768px tablet.
- 1024px small desktop/tablet landscape.
- 1280px desktop.
- 1440px wide desktop.

Check actual layout behavior: navigation, text wrapping, card stacking, images, buttons, forms, overflow, and touch target spacing. Do not treat a screenshot at one viewport as complete responsive verification.

## 6. Accessibility requirements

Target WCAG 2.2 AA for the authored experience, subject to manual and automated verification.

- Semantic landmarks and heading hierarchy.
- Keyboard-operable navigation, controls, dialogs, and forms.
- Visible focus indicators that are not obscured.
- Sufficient text and non-text contrast.
- Accessible names for controls; decorative icons hidden from assistive technology.
- Form labels, instructions, and programmatically associated errors.
- Meaningful alt text for informative images; empty alt for decorative images.
- Reduced-motion support.
- No information conveyed by color alone.
- Respect browser zoom and text resizing.

Automated scans do not establish full WCAG conformance. Include keyboard and screen-reader spot checks.

## 7. Interaction and motion

- Prefer clear, predictable interactions over decorative animation.
- Provide hover, focus, pressed, disabled, and loading states where relevant.
- Keep motion brief and purposeful; honor `prefers-reduced-motion`.
- Avoid auto-playing audio/video.
- Ensure all essential actions work without hover.

## 8. Content and image rules

- Use real project screenshots only with publication permission.
- Do not use fabricated UI mockups as evidence of a shipped project. If concept imagery is used, label it clearly.
- Optimize image dimensions and formats; provide width/height or aspect-ratio reservation to reduce layout shift.
- Use descriptive alt text based on the actual image.
- Do not expose customer names, personal information, admin credentials, tokens, or private dashboard data in screenshots.

## 9. Design approval gate

Before implementation, provide:
- Sitemap and page/section inventory.
- Wireframes for mobile and desktop.
- Color and typography tokens.
- Key component inventory.
- Responsive behavior notes.
- Accessibility considerations.

Wait for approval before building the full UI.
