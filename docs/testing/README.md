# Testing strategy

| Level | Tool | Runs | Status |
|-------|------|------|--------|
| Static checks | ESLint, TypeScript | Every pull request (CI) | Built |
| Build | Vite | Every pull request (CI) | Built |
| Unit | Vitest (planned) | Every pull request | E05-F02-S02 |
| End to end | Playwright (planned) | Every pull request, phone and laptop widths | E05-F02-S03 |
| Access rules | SQL or client tests against a test database | Before release | E05-F03-S02 |
| Accessibility | axe or Lighthouse | Every pull request | E05-F05-S01 |
| Manual | Checklist below | Each story | Ongoing |

Tests name the story they cover, for example `E02-F02-S01: replaces photo only after save`.

## Manual checklist per story

- Acceptance criteria checked one by one
- Phone (390px) and laptop (1440px): no sideways scrolling, menu works, no console errors
- Empty, loading, error and success states seen
- Keyboard-only pass for anything clickable
