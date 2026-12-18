# Security

## What we protect

| Asset | Risk | Control |
|-------|------|---------|
| Contact and volunteer messages (personal data) | Read by visitors | Row-level security: insert only for visitors, read for admins |
| Meeting minutes | Leak of internal decisions | Private bucket, signed links that expire in 60 seconds, admin-only rows |
| Admin access | Account takeover | One-time email links, no public sign-up, admin list in the database |
| Keys | Leak in the repository | `.env*` ignored; only the public anon key is used in the browser |
| Dependencies | Known vulnerabilities | Scanning planned (E05-F03-S01) |

## Release checklist (every production-ready release)

- [ ] No secrets in the diff (`git diff` reviewed; scanner clean once enabled)
- [ ] Access rules unchanged, or the access-rule test (E05-F03-S02) updated and passing
- [ ] New admin features are protected by database rules, not only hidden on screen
- [ ] Forms collect only what the story needs and ask for consent
- [ ] `npm audit` reviewed for high and critical issues
- [ ] Security review of the pull request for anything touching auth, storage or data

## Known limits

- GitHub Pages cannot send custom security headers; a Content Security Policy needs a meta tag.
- The free database pauses after a week without activity; the site keeps working but admin data
  is unavailable until it is resumed.
