# E01 Public website

Visitors learn who Vriksha Mithra is, what it does and how to help. Release 1 merged Dec 15, 2026.

## E01-F01 Site shell

**E01-F01-S01** As a visitor I want a header with the organisation's name and working menu links so that I can reach every page.
- Every menu item opens a real page; the logo returns to Home.
- Status: Built · Effort: 4h · Priority: P1 · Roles: everyone

**E01-F01-S02** As a phone visitor I want a menu that opens from a button so that navigation fits a small screen.
- Menu opens and closes; links close it; works with keyboard and screen reader.
- Status: Built · Effort: 2h · Priority: P1 · Roles: everyone

**E01-F01-S03** As a visitor sharing a page I want each page to have its own title and description so that links preview well.
- Status: Built · Effort: 1h · Priority: P2 · Roles: everyone

**E01-F01-S04** As a visitor who follows a broken link I want a friendly "page not found" page with a way back.
- Status: Built · Effort: 1h · Priority: P2 · Roles: everyone

## E01-F02 Content pages

**E01-F02-S01** As a visitor I want a Home page with the mission, programs, impact and ways to help so that I understand the organisation in one screen scroll.
- Impact numbers show only verified values; unknown ones show a placeholder.
- Status: Built (placeholders until E01-F05) · Effort: 4h · Priority: P1

**E01-F02-S02** As a visitor I want an Our Story and Goals page so that I know why the organisation exists.
- Status: Built (draft goals, founding story missing) · Effort: 2h · Priority: P1 · **Open:** [Q3](91-open-questions.md)

**E01-F02-S03** As a visitor I want a Board and Team page with names, roles, photos and bios so that I can trust who runs it.
- Shows published profiles from the database in the admin's chosen order; sample profiles when no database is connected.
- Status: Partial (needs E05-F04-S01 database) · Effort: 3h · Priority: P1 · Depends: E02-F02-S01

**E01-F02-S04** As a visitor I want a Programs page and one page per program so that I see what each program does.
- Status: Built (descriptions need board sign-off) · Effort: 3h · Priority: P1

**E01-F02-S05** As a visitor I want a Photo Gallery so that I can see the work in the field.
- Status: Built (placeholders until real photos) · Effort: 2h · Priority: P2 · Depends: E02-F04-S01 for admin uploads

## E01-F03 Forms

**E01-F03-S01** As a visitor I want a Contact form so that I can send a message without email.
- Required fields validated on screen; consent to store the message is required; confirmation on success; clear error with Retry on failure.
- Status: Partial (saves only once the database exists) · Effort: 3h · Priority: P1 · Depends: E05-F04-S01

**E01-F03-S02** As a would-be volunteer I want a Volunteer form so that I can offer my time.
- Same rules as E01-F03-S01.
- Status: Partial · Effort: 3h · Priority: P1 · Depends: E05-F04-S01

**E01-F03-S03** As a visitor I want to send a request to join as a member, or ask a question, so that the organisation's WhatsApp contact receives it without its phone number being shown on the site.
- Visitor gives name, a way to reply (phone or email), request type (join as member or general question), a message and consent.
- The request reaches the organisation's WhatsApp contact (the founder president's number).
- The number never appears on the page, in the site's code or in any link; it is kept in a private server setting, never in this repository.
- Visitor sees a confirmation; on failure a clear error with Retry; requests also appear in the admin form inbox (E02-F06-S01).
- Status: Planned · Effort: 6h to 12h depending on Q10 · Priority: P1 (before the site is announced) · Roles: everyone sends · Depends: E05-F04-S01 · **Open:** [Q10](91-open-questions.md)

## E01-F04 Policy pages

**E01-F04-S01** As a visitor or payment provider I want Privacy, Terms and Refund pages so that the site meets basic legal and gateway requirements.
- Status: Partial (draft templates; every [bracket] needs an adviser) · Effort: 2h · Priority: P1 · **Open:** [Q2](91-open-questions.md)

## E01-F05 Real content

**E01-F05-S01** As the organisation I want every placeholder replaced with signed-off content so that the public site is accurate.
- Covers the items in `CONTENT_TODO.md`; a board member signs off names, numbers and photos.
- Status: Planned · Effort: 4h once content arrives · Priority: P1 · **Open:** [Q1, Q3](91-open-questions.md)
