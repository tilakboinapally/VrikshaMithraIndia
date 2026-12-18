# Vriksha Mithra: how we build this site

This folder is the single source of truth for the website's lifecycle. Every change starts as a
user story here and ends as a merged pull request that passed the checks below.

| Phase | Where it lives | Output |
|-------|----------------|--------|
| 1. Requirements | [`requirements/`](requirements/README.md) | Epics, features and user stories (E##-F##-S##) with acceptance criteria |
| 2. Planning | [`requirements/09-backlog-by-priority.md`](requirements/09-backlog-by-priority.md) | Stories ordered into iterations |
| 3. UX and design | [`design/`](design/README.md), `replica/design/` | Design tokens, component rules, page patterns |
| 4. Architecture | [`architecture/`](architecture/README.md) | System view, data model, decision records (ADRs) |
| 5. Security | [`security/`](security/README.md) | Threats, controls, release checklist |
| 6. Build | `src/`, `supabase/` | One branch and one pull request per story |
| 7. Testing | [`testing/`](testing/README.md) | Test strategy and the checks each story must pass |
| 8. CI/CD and release | [`operations/`](operations/README.md), `.github/workflows/` | Pull request checks, automatic deploy, rollback |

## Working agreement

- **Iterations.** Short iterations (length agreed in [open questions](requirements/91-open-questions.md)).
  Each starts with picking stories from the backlog and ends with a short review of what shipped.
- **Definition of Ready.** A story is ready when it has acceptance criteria, an effort estimate,
  its roles, its dependencies built, and no open question that changes the outcome.
- **Definition of Done.** Code merged to `main` through a pull request; lint, type check and build
  pass in CI; acceptance criteria checked on a phone and a laptop; tests added where the story has
  rules; docs and story status updated; nothing invented in public content.
- **Branches.** `feature/<story-id>-<short-name>` for stories, `fix/<short-name>` for bugs,
  `docs/<topic>` for documents. Never commit to `main` directly.
- **Content rule.** Public text, names, numbers and photos come from the organisation and are
  signed off by a board member. Unknowns stay as visible placeholders.
- **Secrets rule.** No keys, passwords or personal data in the repository, ever.

## Production-ready gate

The site is called production ready when all of these hold:

1. Every page has real, signed-off content (no placeholders on public pages).
2. Contact and volunteer forms save to the database and only admins can read them.
3. Admin area works end to end with at least two admins.
4. Policy pages reviewed by an adviser.
5. CI runs lint, type check, build, unit tests and an end-to-end smoke test on every pull request.
6. Security checklist in `security/` passes, including a row-level access test.
7. Custom domain with HTTPS, if the organisation wants one.
