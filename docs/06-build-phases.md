# 06 Build Phases and Approval Gates

## Execution contract

- Complete the read-only audit before modifying an existing repository.
- Present findings, proposed architecture, scope, risks, and plan.
- Wait for explicit approval.
- Execute one phase at a time.
- Stop at each phase gate and report evidence.
- Do not proceed to the next phase without approval.

## Phase 0 — Repository and architecture baseline

### Scope
- Read-only audit of repository, stack, scripts, routes, content, tests, and deployment.
- Confirm static-export requirements and hosting compatibility.
- Confirm package manager, supported Node version, build commands, and CI.
- Decide contact-form delivery architecture.
- Identify privacy/data collection requirements.
- Confirm optional MCP needs and permissions.

### Deliverables
- Audit report.
- Architecture decision record for static export, hosting, contact delivery, and analytics.
- Proposed repository structure.
- Phased implementation plan and risk list.

### Gate
No implementation until the owner approves the audit and architecture decisions.

## Phase 1 — Positioning and content

### Scope
- Confirm target audience and positioning.
- Verify project status, naming permissions, URLs, role, contributions, and technologies.
- Draft About and Services content.
- Prepare case-study content from verified evidence.
- Identify missing screenshots and proof.

### Deliverables
- Approved content inventory.
- Three case-study drafts or fewer if evidence/permission is unavailable.
- Explicit placeholders for missing facts.

### Gate
No invented facts; owner approves public-facing content before it is embedded in the site.

## Phase 2 — Design system and UX

### Scope
- Sitemap and wireframes.
- Mobile and desktop layouts.
- Color, typography, spacing, and component tokens.
- Navigation and interaction states.
- Accessibility and reduced-motion plan.

### Deliverables
- Approved wireframes.
- Design token specification.
- Component inventory.
- Responsive behavior notes.

### Gate
Owner approves the direction before full UI implementation.

## Phase 3 — Core portfolio implementation

### Scope
- Shared layout, navigation, footer.
- Home, Projects, Services, About, and Contact pages as approved.
- Case-study route/template and approved project pages.
- Content-driven components.
- Responsive states and accessible interactions.

### Deliverables
- Working pages and navigation.
- Content sourced from the approved content files.
- Functional external links and project actions.
- Tests for critical components/routes.

### Gate
Review page completeness, mobile/desktop behavior, accessibility, and content accuracy before polish.

## Phase 4 — Contact, SEO, performance, and hardening

### Scope
- Implement the approved contact delivery approach compatible with static export.
- Add metadata, Open Graph, canonical URLs, sitemap, and robots rules.
- Optimize images, fonts, and loading behavior.
- Apply security headers at the hosting/CDN layer where applicable.
- Run automated and manual verification.

### Deliverables
- Verified contact flow and failure states.
- SEO implementation.
- Performance and accessibility reports.
- Security checklist results.
- Known-issues list.

### Gate
No launch if contact delivery, privacy disclosures, critical accessibility, or security requirements remain unresolved.

## Phase 5 — Deployment and launch

### Scope
- Configure custom domain and HTTPS.
- Deploy preview, then production after approval.
- Run production smoke tests.
- Verify canonical host, redirects, sitemap, robots, forms, analytics consent/privacy behavior, and social links.
- Prepare rollback.

### Deliverables
- Production URL.
- Deployment and rollback notes.
- Smoke-test report.
- Final release checklist.

### Gate
Owner explicitly approves production release and public announcement.

## Phase completion report

For every phase, report:
- Scope completed and excluded.
- Files changed.
- Commands run and exact outcomes.
- Tests passed/failed/not run.
- Screenshots or evidence where relevant.
- Risks and unresolved decisions.
- Git status and diff review.
- Acceptance criteria status.
- Confirmation that work has stopped pending approval.
