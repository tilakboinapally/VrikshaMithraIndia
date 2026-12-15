# Content still needed before launch

The site shows clearly marked placeholders ("To be confirmed", "Photo coming soon",
"Coming soon") wherever real content is missing. Nothing below has been invented.

| # | What | Where it goes |
|---|------|---------------|
| 1 | Official spelling of the name (Vriksha Mithra, Vrikshamitra or other) and logo | `src/content/site.ts` (`name`), `index.html`, `src/components/site/Logo.tsx` |
| 2 | Registration type and which of 12A, 80G, FCRA and CSR-1 are held | `site.registration`, About page, footer |
| 3 | Contact email, phone and registered address | `site.email`, `site.phone`, `site.address` |
| 4 | Founding story (who, where, when) | `src/pages/About.tsx` |
| 5 | Board confirmation of the four goals and three program descriptions | `src/content/site.ts` (`goals`, `programs`) |
| 6 | Board names, roles, bios and photos (with consent) | Admin area, once the database is connected |
| 7 | Verified impact numbers (trees, communities, volunteers, sites) | `impactStats` in `src/content/site.ts` |
| 8 | Real photos for hero, programs and gallery, with consent (guardian consent for children) | `PhotoPlaceholder` spots on Home, Programs, Gallery |
| 9 | Policy pages checked by an adviser; fill every `[bracket]` | `src/pages/legal/` |
| 10 | Domain name and languages | hosting set-up |
