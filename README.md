# Vriksha Mithra website

React, Vite, TypeScript, Tailwind and shadcn/ui. Release 1 of the website plan:
Home, Our story and goals, Board and team, Programs (one page each), Gallery,
Get involved (volunteer form), Contact form, Privacy, Terms and Refund pages,
plus an admin area for board profiles and private meeting minutes.

## How we work

Requirements, design, architecture, security, testing and release notes live in [`docs/`](docs/README.md).
Every change starts as a user story in `docs/requirements/` and ships through a pull request
that passes CI.

## Run it

```sh
npm install
npm run dev      # http://localhost:8080
npm run build
npm run lint
```

## Where things live

- `src/content/site.ts`: name, mission, contact details, goals, programs, impact numbers
- `src/index.css` and `tailwind.config.ts`: the green design tokens (source: `replica/design/tokens.json`)
- `src/pages/`: one file per page; `src/pages/admin/` for the admin area
- `supabase/migrations/`: database tables, storage buckets and access rules
- `CONTENT_TODO.md`: real content still needed before launch

## Hosting on GitHub Pages (free)

`.github/workflows/deploy-pages.yml` builds the site and publishes it on every push to `main`.
One-time setup: in the repository's **Settings > Pages**, set **Source** to **GitHub Actions**.
The site then lives at `https://<user>.github.io/<repo>/`.

When the admin database exists, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under
**Settings > Secrets and variables > Actions > Variables** (both are safe to be public; the
access rules protect the data), then re-run the workflow.

## Admin area setup

The public site works without a database (forms show a "not saved" note and the
Board page shows sample profiles). To switch on the admin area and the forms:

1. Create a Supabase project for the organisation.
2. Run `supabase/migrations/20261215000000_release1_admin.sql` in its SQL editor.
3. In Authentication, invite each admin by email (public sign-ups stay off).
4. Make them an admin in the SQL editor:
   `insert into public.admins (user_id, email) select id, email from auth.users where email = 'person@example.org';`
5. In Authentication > URL configuration, add the site address (and `http://localhost:8080`) as redirect URLs.
6. Copy `.env.example` to `.env.local` and fill in the project URL and anon key.
   Set the same two variables in the hosting provider (see Hosting above). Never commit real keys.

Admins sign in at `/admin` with a one-time email link. Access rules:

| Data | Visitors | Admins |
|------|----------|--------|
| Board profiles | read published only | add, edit, hide, delete |
| Board photos | view | upload, replace, delete |
| Meeting minutes and files | none | full access |
| Contact and volunteer forms | send only | read |
