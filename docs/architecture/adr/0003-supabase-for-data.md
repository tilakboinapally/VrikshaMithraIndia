# ADR 0003: Supabase for auth, data and files

- Status: Accepted in principle; project choice open (see Q5)
- Context: Admins need sign-in, board profiles, private minutes and form storage, at no cost.
- Decision: Supabase free tier with row-level security; one-time email links for admins.
- Consequences: Free tier allows two active projects per account and pauses after a week without
  activity. The anon key is public by design; safety rests on the access rules, which need tests.
