// Shape check for a Scene date before it's interpolated into an outbound
// URL. Both public showtime server actions take a date straight from the
// caller and splice it into `?business_day=`, so this bounds what can end
// up in that query string to literally DD-MM-YYYY.
export function isValidShowtimeDate(date: string): boolean {
  return /^\d{2}-\d{2}-\d{4}$/.test(date);
}

// Shape check for a Scene movie slug, for the same reason: a slug is
// spliced into the URL path. Scene's own slugs are lowercase words joined
// by hyphens or underscores, sometimes with digits (a year or a sequel
// number) -- confirmed for real that underscore-joined slugs are common,
// not an edge case ("resident_evil", "fall_2", "mahmoud_eltany",
// "practical_magic_2", "shish_dou" all live on CFC's listing at once).
// The original hyphen-only version silently broke the showtime picker
// for every one of these titles: isValidSceneSlug rejected the slug,
// getDayShowtimes threw before any fetch, and the client's generic
// "couldn't load" error looked identical to a real network failure.
export function isValidSceneSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/i.test(slug) && slug.length <= 120;
}

// Scene's own date format throughout this app: DD-MM-YYYY, matching the
// `business_day` param its AJAX showtime endpoint expects (see
// fetchDayShowtimes). Shared here since both the per-cinema page and the
// movie detail page's showtime picker need to parse/sort/filter it.
export function parseSceneDate(date: string): Date {
  const [d, m, y] = date.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Drops dates already in the past. Cached bookable-date lists
// (showtimes_cache.raw_showtimes) only refresh on the next scrape/poll
// cycle, so a date can outlive its own relevance (e.g. "yesterday" still
// listed) until then -- neither page should show a picker tab for a day
// that's already gone.
export function filterFutureDates(dates: string[]): string[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return dates.filter((date) => parseSceneDate(date) >= today);
}

// "Thu, Oct 24" style label for a Scene date, used by both date-tab
// pickers (DateTabStrip's consumers).
export function formatSceneDateLabel(date: string): string {
  const [day, month, year] = date.split('-');
  if (!day || !month || !year) return date;
  const parsed = new Date(Number(year), Number(month) - 1, Number(day));
  return parsed.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
