# Portfolio Documentation

Version: 2.0  
Status: Working specification — decisions marked `OPEN` must be resolved before the affected implementation phase.

This documentation defines the content, design, engineering workflow, security baseline, testing strategy, and release criteria for a professional developer portfolio.

## Operating principles

1. **Evidence before claims.** Publish only project details, responsibilities, technologies, outcomes, client permissions, and security claims that can be substantiated.
2. **Audit before implementation.** If a repository already exists, inspect it read-only before proposing or making changes.
3. **Approval before material changes.** Present findings, decisions, scope, and a phased plan. Do not implement substantial changes until the owner approves.
4. **One phase at a time.** Implement only the approved phase, stop at its review gate, and wait for approval before continuing.
5. **Preserve existing behavior.** Avoid unrelated refactors, dependency changes, route changes, or design changes.
6. **Verify, do not assume.** Report commands, test results, failures, and limitations accurately. Never claim a check passed unless it ran successfully.
7. **No fabricated portfolio content.** Use explicit placeholders until facts and publication permissions are confirmed.

## Reading order

| File | Purpose | Required before |
|---|---|---|
| `AGENTS.md` | Persistent agent rules and approval gates | Every agent session |
| `01-positioning-and-content.md` | Audience, positioning, claims, content | Phase 1 |
| `02-site-structure-and-design.md` | Information architecture and visual system | Phase 2 |
| `03-case-study-template.md` | Evidence-led project case studies | Phase 1 / 3 |
| `04-git-workflow.md` | Branching, review, CI and change control | Phase 0 |
| `05-mcp-setup.md` | Optional MCP integrations and trust boundaries | Phase 0, if used |
| `06-build-phases.md` | Phases, gates and deliverables | All implementation |
| `07-security-checklist.md` | Security requirements and release checks | Before launch |
| `08-testing-strategy.md` | Automated and manual verification | Phase 0 onward |
| `09-seo-and-performance.md` | Search, metadata and performance requirements | Phase 3 onward |
| `10-deployment-and-operations.md` | Hosting, static export, contact delivery and operations | Phase 0 / 5 |
| `11-portfolio-acceptance-criteria.md` | Objective release acceptance criteria | Final review |

## How to use these documents

- Copy `AGENTS.md` to the repository root.
- Give the coding agent the relevant document(s) for the current task, not an instruction to implement the entire portfolio at once.
- Treat this documentation as a specification, not proof that a feature has been implemented.
- Resolve each `OPEN` decision with the owner. Do not let the agent silently choose business, privacy, hosting, or content decisions.
- Keep an implementation plan and changelog in the repository if the project workflow requires them.

## Definition of done

A phase is done only when its deliverables exist, applicable acceptance criteria pass, tests and builds have been run, the diff has been reviewed, and the owner explicitly accepts the phase.

A portfolio is not “10/10” merely because its documentation is comprehensive. Its quality must ultimately be demonstrated by the accuracy of its claims, the shipped experience, accessibility, reliability, performance, and verifiable project evidence.
