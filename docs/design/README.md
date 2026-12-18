# UX and design

- **Tokens:** `replica/design/tokens.json` (colours, type, radius, shadows) mapped to CSS variables
  in `src/index.css` and `tailwind.config.ts`.
- **Components:** `replica/design/components.md` lists each component and its states.
- **Palette:** forest and sage greens with a lime accent. Every text and background pair passes
  WCAG AA (checked with the contrast tool in the replica-design skill).
- **Type:** Fraunces for headings, Plus Jakarta Sans for text.

## UX principles

1. Mobile first: design at 390px, then widen.
2. Every page answers who we are, what we did, or how to help.
3. Honest content: placeholders are visible, never disguised as facts.
4. Motion is gentle and turns off when the visitor asks for reduced motion.
5. Every form shows what is required, confirms success, and offers Retry on failure.
6. Admin screens confirm before deleting.

## Design workflow per story

A story that changes a page lists its screens and states (empty, loading, error, success) in its
acceptance criteria. Screenshots at phone and laptop widths go in the pull request.
