import { describe, expect, it } from 'vitest';
import {
  filterFutureDates,
  isValidSceneSlug,
  isValidShowtimeDate,
} from './dates';

describe('isValidShowtimeDate', () => {
  it('accepts DD-MM-YYYY', () => {
    expect(isValidShowtimeDate('24-10-2026')).toBe(true);
  });

  it('rejects other shapes', () => {
    expect(isValidShowtimeDate('2026-10-24')).toBe(false);
    expect(isValidShowtimeDate('not-a-date')).toBe(false);
  });
});

describe('isValidSceneSlug', () => {
  it('accepts lowercase hyphenated slugs', () => {
    expect(isValidSceneSlug('toy-story-5-2d')).toBe(true);
  });

  it('accepts underscore-joined slugs', () => {
    // Real Scene slugs, confirmed live: underscores are common, not an
    // edge case -- the original hyphen-only regex rejected all of these
    // and silently broke the showtime picker for them.
    expect(isValidSceneSlug('resident_evil')).toBe(true);
    expect(isValidSceneSlug('fall_2')).toBe(true);
    expect(isValidSceneSlug('mahmoud_eltany')).toBe(true);
  });

  it('accepts slugs mixing hyphens and underscores', () => {
    expect(isValidSceneSlug('practical_magic-2')).toBe(true);
  });

  it('rejects a query-string injection attempt', () => {
    expect(isValidSceneSlug('toy-story?business_day=1')).toBe(false);
  });

  it('rejects a slug over the length cap', () => {
    expect(isValidSceneSlug('a'.repeat(121))).toBe(false);
  });
});

describe('filterFutureDates', () => {
  it('drops past dates and keeps future ones', () => {
    expect(filterFutureDates(['01-01-2020', '01-01-2099'])).toEqual(['01-01-2099']);
  });
});
