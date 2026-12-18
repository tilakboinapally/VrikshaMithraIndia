# E02 Content admin

Admins keep the site current without code changes. All admin features are **admin only**,
enforced by database access rules, not only hidden on screen.

## E02-F01 Admin sign-in

**E02-F01-S01** As an admin I want to sign in with a one-time email link so that I need no password.
- Only emails on the admin list can sign in; public sign-up is off; others see "not an admin".
- Status: Partial (built, needs the database) · Effort: 3h · Priority: P1 · Depends: E05-F04-S01

**E02-F01-S02** As an admin I want to add or remove other admins from the admin area so that I don't need database access.
- Status: Planned · Effort: 4h · Priority: P2 · **Open:** [Q5](91-open-questions.md)

## E02-F02 Board profiles

**E02-F02-S01** As an admin I want to add, edit, reorder, hide and delete board members with a photo and bio so that the Board page stays current.
- Replacing a photo removes the old one only after the save succeeds; a warning shows if removal fails.
- Status: Partial (built; fix in pull request 2) · Effort: 6h · Priority: P1 · Depends: E05-F04-S01

## E02-F03 Meeting minutes

**E02-F03-S01** As an admin I want to upload, list, open and delete meeting minutes so that records are kept in one private place.
- Files are private; links to open them expire after a minute; visitors cannot list or read minutes.
- Status: Partial (built, needs the database) · Effort: 6h · Priority: P1 · Depends: E05-F04-S01

**E02-F03-S02** As a board member I want to read minutes without being an admin.
- Status: Planned · Effort: 4h · Priority: P3 · **Open:** [Q6](91-open-questions.md)

## E02-F04 Gallery management

**E02-F04-S01** As an admin I want to upload, caption and remove gallery photos so that the gallery shows recent work.
- Photo consent is confirmed by the admin on upload (guardian consent for children).
- Status: Planned · Effort: 6h · Priority: P2

## E02-F05 Events and news

**E02-F05-S01** As an admin I want to post events and news so that visitors see what is coming up.
- Status: Planned · Effort: 8h · Priority: P3

## E02-F06 Form inbox

**E02-F06-S01** As an admin I want to read contact messages and volunteer sign-ups in the admin area so that we can reply.
- Status: Planned · Effort: 4h · Priority: P1 · Depends: E01-F03-S01
