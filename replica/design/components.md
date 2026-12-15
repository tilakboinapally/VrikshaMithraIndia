# Components

Tokens: `replica/design/tokens.json` (0 WCAG AA failures, checked with contrast.py).
Fonts: Fraunces (headings) and Plus Jakarta Sans (body), both open source.

Button (`src/components/ui/button.tsx`)
  variants  default (forest), outline, lime (on dark), onDark, ghost, secondary, destructive, link
  sizes     sm 36px, default 40px, lg 48px, icon 40px; pill radius
  states    hover (darker forest), focus-visible 2px ring, disabled, loading (spinner + label)

SiteHeader: sticky, blurred on scroll, skip link, dropdowns (Radix menu, keyboard
  accessible) on laptop, slide-in sheet menu on phone.
SiteFooter: forest background, contact column, three link columns, policies row.
PageHeader / SectionHeading: eyebrow, serif title, intro.
PhotoPlaceholder: labelled stand-in for a missing photo (role="img").
DraftBadge: dashed chip marking content awaiting confirmation.
ProgramCards, GetInvolved cards, Stats band (shows "Coming soon" until verified).
ContactForm / VolunteerForm: react-hook-form + zod, inline errors, consent checkbox,
  success state, honest "not saved" note when the database is not connected.
Admin: sign-in (email link), board manager (add, edit, hide, delete, photo upload),
  minutes manager (add, edit, delete, private file attachment).
