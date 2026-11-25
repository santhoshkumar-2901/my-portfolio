# 07 Security Checklist

Use this checklist as a release aid, not as a certification. Mark an item complete only after checking the actual deployment and implementation.

## 1. Repository and supply chain

- [ ] No secrets in current files, build output, or Git history.
- [ ] `.env*` files are ignored appropriately; `.env.example` contains placeholders only.
- [ ] No private keys, tokens, customer data, or internal URLs in public assets.
- [ ] Dependencies are intentional, maintained, and installed from the committed lockfile.
- [ ] Dependency audit completed; findings reviewed rather than blindly ignored.
- [ ] Automated dependency/security alerts enabled where available.
- [ ] CI workflows and third-party actions are trusted and pinned according to project policy.

## 2. Static-site and hosting exposure

- [ ] No secret or privileged credential is embedded in client-side code or static output.
- [ ] Inspect generated export/build output for accidental environment values and private files.
- [ ] Directory listing and unintended file exposure are disabled at the host.
- [ ] HTTPS is enforced; HTTP redirects to the canonical HTTPS host.
- [ ] Security headers are configured at the hosting/CDN layer and verified in actual responses.
- [ ] CSP is tested against required scripts, styles, images, fonts, and form endpoints; avoid an untested policy that breaks the site.
- [ ] Source maps are handled intentionally and do not expose sensitive source or configuration.

## 3. Contact form and external services

- [ ] Client-side validation improves usability; server/provider-side validation is authoritative.
- [ ] Input length and allowed formats are bounded.
- [ ] Spam/abuse protection and rate limiting are provided by the selected form endpoint/provider.
- [ ] Error, success, timeout, and retry states are clear.
- [ ] No secrets or private provider keys are exposed in browser code.
- [ ] Data sent to the provider is minimized and covered by an appropriate privacy notice.
- [ ] Form delivery is tested end-to-end, including failure handling.
- [ ] No sensitive information is requested unnecessarily.

## 4. Browser and content security

- [ ] External links opened in a new tab use appropriate `rel` protections.
- [ ] User-controlled or CMS content is rendered safely; no unsafe HTML injection.
- [ ] Third-party scripts are minimized and reviewed.
- [ ] Analytics/cookies follow the applicable consent and privacy requirements.
- [ ] No debug routes, test credentials, internal dashboards, or development banners are public.
- [ ] Error pages do not expose stack traces or environment details.

## 5. Operational controls

- [ ] Git/provider tokens are least-privilege, scoped, and rotated.
- [ ] Production deployment permissions are restricted.
- [ ] Domain registrar and hosting accounts use MFA where available.
- [ ] Rollback procedure is documented and tested or otherwise verified.
- [ ] A process exists to remove compromised credentials and replace affected deployments.

## 6. AI-assisted code review

- [ ] Review code that handles input, external links, forms, data, environment variables, and third-party integrations.
- [ ] Check generated code for insecure defaults, hardcoded secrets, unsafe HTML, and unnecessary dependencies.
- [ ] Confirm the agent did not weaken tests, lint rules, CSP, or security controls to make a build pass.
- [ ] Review the complete diff, not only the agent's summary.

## 7. Release evidence

Record the date, deployment URL, reviewer, commands/tools used, findings, and remediation status. Do not state “fully secure” or “security certified” based on this checklist alone.
