-- Removes VOX Cinemas from the app (December 2026). Data-only: no table,
-- column or constraint changes, so supabase/schemas/ is untouched.
-- branches.chain still allows 'vox'; tightening that check is a separate
-- schemas/ change, safe once this has run.
--
-- Deleting the three VOX branch rows cascades (ON DELETE CASCADE) to
-- showtimes_cache, movie_branch_slugs, cinema_follows, notification_log
-- and notification_deliveries. profiles.subscribed_branch_ids is a plain
-- text[] with no foreign key, so VOX ids are stripped from it explicitly.
-- Movies that were only ever listed at VOX keep their `movies` row
-- (watchlists may reference them); with no showtimes left they simply
-- stop appearing as bookable.
--
-- Idempotent: safe to re-run; every statement is a no-op once applied.

update public.profiles
set subscribed_branch_ids = array(
  select b from unnest(subscribed_branch_ids) as b
  where b not in ('vox-moe', 'vox-alex', 'vox-almaza')
)
where subscribed_branch_ids && array['vox-moe', 'vox-alex', 'vox-almaza']::text[];

delete from public.branches where chain = 'vox';
