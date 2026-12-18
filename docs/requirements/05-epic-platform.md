# E05 Platform, quality and security

Everything that keeps the site running, safe and easy to change.

## E05-F01 Hosting

**E05-F01-S01** As the organisation I want the site published free on GitHub Pages on every merge to `main`.
- Status: Built (Dec 17, 2026) · Effort: 2h · Priority: P1

**E05-F01-S02** As the organisation I want the code repository private while the site stays public.
- Needs GitHub Pro or higher for Pages from a private repository.
- Status: Planned (a settings change only the repository owner can make) · Effort: 0.5h · Priority: P1

**E05-F01-S03** As the organisation I want the site on our own domain with HTTPS.
- Status: Planned · Effort: 1h plus DNS wait · Priority: P2 · **Open:** [Q4](91-open-questions.md)

## E05-F02 Continuous integration

**E05-F02-S01** As a maintainer I want every pull request checked (lint, type check, build) so that broken code never reaches `main`.
- Status: Built (this branch) · Effort: 1h · Priority: P1

**E05-F02-S02** As a maintainer I want unit tests for rules (form validation, data helpers) run in CI.
- Status: Planned · Effort: 4h · Priority: P1

**E05-F02-S03** As a maintainer I want an end-to-end smoke test (every page loads, menu works, forms validate) run in CI.
- Status: Planned · Effort: 6h · Priority: P1

## E05-F03 Security

**E05-F03-S01** As the organisation I want dependency and secret scanning so that known holes are flagged.
- Status: Planned · Effort: 1h · Priority: P1

**E05-F03-S02** As the organisation I want a tested proof that visitors cannot read forms, minutes or hidden profiles.
- Automated test signs in as a visitor and as an admin against the database rules.
- Status: Planned · Effort: 4h · Priority: P1 · Depends: E05-F04-S01

## E05-F04 Database

**E05-F04-S01** As the organisation I want a free database set up with the access rules applied so that forms and the admin area work.
- Status: Planned · Effort: 2h · Priority: P1 · **Open:** [Q5](91-open-questions.md)

## E05-F05 Accessibility and performance

**E05-F05-S01** As a visitor using a phone or assistive technology I want pages that load fast and meet WCAG 2.1 AA.
- Automated accessibility and performance checks in CI with agreed thresholds.
- Status: Planned · Effort: 4h · Priority: P2
