# ADR 0002: Host on GitHub Pages

- Status: Accepted (Dec 17, 2026)
- Context: The owner wants no paid plans and already has GitHub Pro. The plan had suggested Vercel.
- Decision: Build with GitHub Actions and publish to GitHub Pages. `vercel.json` stays so a move
  to Vercel remains possible.
- Consequences: Free hosting with HTTPS and custom-domain support. No server code and no custom
  response headers, so security headers must come from a meta tag or a future proxy.
