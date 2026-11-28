# TRDWRKS

Community for all trades, with field posts, craftsmanship ratings, portfolios, competitions, jobs, verified AHJ Q&A, Toolbox resources and moderation.

## Local development

1. Install Node.js 22+ and run `npm ci`.
2. Copy `.env.example` to `.env.local` and populate the Supabase project URL and publishable/anon key. Never use a service-role key in the browser.
3. Apply the SQL files in `supabase/migrations` in order to a Supabase project (or use the Supabase CLI with a linked project). The first three migrations may already be applied; apply only outstanding migrations.
4. Enable email/password authentication and configure the development and production site URLs and email redirect allowlist in Supabase.
5. Run `npm run dev` and create an account and profile. An authorized database operator can bootstrap the first administrator using `insert into public.admins(user_id) values ('<profile UUID>');` in the SQL editor. Grant AHJ verification only after independently confirming identity and jurisdiction.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.

For live acceptance testing, use separate member, inspector and admin accounts. Verify profile creation, uploads, cross-account reactions/comments, one rating per non-owner, competition entries and ranking, portfolio, job application visibility, AHJ verification, reporting and moderation, and private notifications. Check that unauthorized writes are denied by RLS. No production connection is assumed by this repository.

Ratings accept integers 1–10 and calculate a score out of 100: craftsmanship 25%, code 30%, layout 25%, cleanliness 20%. Competition scores include ratings received during the scheduled period. Toolbox and competition content is curated through Admin. Photos are private to authenticated members and use time-limited signed URLs.
