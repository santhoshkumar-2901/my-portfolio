# 04 Git and Change-Control Workflow

## 1. Repository baseline

Before implementation:
- Initialize or inspect the repository.
- Confirm the intended package manager and lockfile.
- Add an appropriate `.gitignore`.
- Add `.env.example` containing variable names and safe placeholders only.
- Add a README with setup, scripts, architecture notes, and deployment overview.
- Confirm branch protection and CI capabilities for the chosen Git host.

Do not assume every host or plan supports every protection feature. Verify the available settings.

## 2. Branch strategy

Use short-lived branches:
- `feat/<short-description>`
- `fix/<short-description>`
- `docs/<short-description>`
- `chore/<short-description>`

Never work directly on `main`. For a solo project, a pull request can still provide a useful review boundary; if the hosting plan does not support required checks, document the manual equivalent.

## 3. Commit conventions

Use Conventional Commit-style prefixes:
- `feat:` new functionality
- `fix:` bug fix
- `docs:` documentation
- `style:` formatting-only changes
- `refactor:` behavior-preserving restructuring
- `perf:` performance improvement
- `test:` tests
- `chore:` maintenance/tooling

Keep commits focused and describe the reason, not just the file changed.

## 4. Pull request/review contents

Each PR should include:
- What changed and why.
- Scope and linked requirement/phase.
- Screenshots or recording for UI changes.
- Tests and checks executed, with results.
- Accessibility/responsive checks relevant to the change.
- Security/privacy impact.
- Known limitations and follow-up work.

Review the diff for unrelated changes, generated artifacts, secrets, accidental content changes, and dependency drift.

## 5. CI baseline

Run applicable checks on each PR:
- Install using the committed lockfile (`npm ci`, `pnpm install --frozen-lockfile`, or the repository's actual package manager).
- Lint.
- Type-check.
- Unit/integration tests.
- Production build.
- Optional browser, accessibility, and performance checks where stable and configured.

Do not add CI jobs that require secrets for ordinary pull-request validation unless the exposure model is understood and safe.

## 6. Merge and release

- Merge only after review and required checks pass.
- Prefer squash merge for focused history if it fits the repository's conventions.
- Delete merged branches when safe.
- Deploy to preview/staging first.
- Run smoke checks before production release.
- Keep a known-good deployment or rollback procedure.

## 7. Recovery

If a change causes a regression:
1. Stop further changes.
2. Capture the failure and affected commit/deployment.
3. Reproduce the issue.
4. Revert or apply a narrowly scoped fix.
5. Re-run relevant tests and smoke checks.
6. Record the incident and prevention action.

Never rewrite shared history or force-push without understanding the impact and obtaining approval.
