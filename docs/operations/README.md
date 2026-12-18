# CI/CD and operations

## Pipeline

1. Branch per story, pull request to `main`.
2. **CI** (`.github/workflows/ci.yml`): `npm ci`, lint, type check, build. Must pass before merge.
3. Review: the owner reviews; an automated code reviewer also comments.
4. Merge to `main`.
5. **CD** (`.github/workflows/deploy-pages.yml`): builds with the Pages path and publishes to
   GitHub Pages.

## Environments

| Environment | Where | How |
|-------------|-------|-----|
| Local | `npm run dev` on port 8080 | `.env.local` for database settings |
| Production | GitHub Pages | Repository variables `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` |

A separate preview environment is not set up; pull request checks plus local runs cover review.

## Rollback

Revert the bad merge on `main` (GitHub's Revert button on the pull request). The deploy workflow
publishes the reverted code automatically. To re-publish without a change, run the deploy
workflow from the Actions tab.

## Recommended repository settings (owner only)

- Branch protection on `main`: require the CI check and a pull request.
- Visibility: private (needs GitHub Pro for Pages to stay public).
- Pages source: GitHub Actions.
