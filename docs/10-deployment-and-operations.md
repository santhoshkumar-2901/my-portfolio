# 10 Deployment and Operations

## 1. Static-export architecture constraint

The current intended stack is Next.js with static export. A static export produces files for a static host; it does not provide a running Next.js server for server-side API routes, route handlers, or server actions.

Therefore:
- Do not design a contact form around a Next.js server endpoint unless the rendering/deployment architecture is explicitly changed and approved.
- Do not place private API keys or privileged credentials in browser code.
- Select a separate form provider/serverless endpoint or another approved delivery service.
- Confirm provider capabilities, data location, privacy terms, spam controls, rate limits, and pricing before selection.
- Treat provider choice as an `OPEN` architecture decision until the owner approves it.

## 2. Hosting decision

Before implementation, confirm:
- Static host and supported build output directory.
- Required Node.js version for build/CI.
- Build command and export output.
- Custom-domain and HTTPS behavior.
- Redirect and header configuration.
- Environment-variable handling for build-time public values.
- Preview deployment behavior.
- Rollback mechanism.

Do not assume hosting-specific headers, redirects, or 404 behavior are identical across providers.

## 3. Environment separation

Maintain distinct development, preview, and production configuration.

- Public values may be embedded in a static bundle; treat them as public.
- Never use a client-exposed environment variable for a secret.
- Keep provider credentials only in the server-side/provider secret store.
- Use separate test and production form destinations where possible.
- Avoid production data in local development.

## 4. Contact form operational requirements

The selected form architecture must support:
- Server/provider-side validation.
- Abuse prevention and rate limiting.
- Bounded input lengths and acceptable content types.
- Clear success and failure responses.
- Delivery confirmation or an observable delivery mechanism.
- A privacy notice describing what is collected and why.
- A retention/deletion approach appropriate to the provider and applicable obligations.

The browser should not display “message sent” until the endpoint/provider returns a success response. A client-side success animation alone is not proof of delivery.

## 5. Preview and production release

Release sequence:
1. Build from the reviewed commit.
2. Deploy to preview/staging.
3. Verify routes, assets, forms, metadata, headers, redirects, and responsive behavior.
4. Review logs/provider delivery evidence where available.
5. Obtain owner approval.
6. Deploy the approved commit to production.
7. Run production smoke checks.

## 6. Production smoke checklist

- [ ] Canonical domain resolves over HTTPS.
- [ ] HTTP redirects correctly.
- [ ] Home, project index, case studies, services, about, and contact routes work.
- [ ] No broken images, fonts, or assets.
- [ ] Navigation and external links work.
- [ ] Contact form is tested safely and delivery is confirmed.
- [ ] Success and failure states work.
- [ ] `robots.txt` and sitemap are reachable and correct.
- [ ] Page metadata and social previews are correct.
- [ ] Security headers are present as intended.
- [ ] No secrets or private files are exposed in public output.
- [ ] Mobile and desktop smoke checks pass.

## 7. Rollback and incident response

Document:
- How to identify the last known-good deployment.
- How to restore it.
- Who can authorize rollback.
- How to revoke exposed tokens.
- How to disable a compromised form integration.
- How to communicate an outage or data exposure.

Do not claim rollback is tested unless it has actually been exercised or verified with the host's documented mechanism.

## 8. Maintenance

After launch:
- Keep dependencies and runtime supported.
- Review security alerts.
- Test contact delivery periodically.
- Check broken links and domain/certificate status.
- Update project status and portfolio content when facts change.
- Remove obsolete credentials and integrations.
