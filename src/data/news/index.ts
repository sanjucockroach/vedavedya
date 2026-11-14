import type { CaArticle } from '../types';
import { NEWS_2026_11_14 } from './2026-11-14';
import { NEWS_2026_11_13 } from './2026-11-13';
import { NEWS_2026_11_12 } from './2026-11-12';

// Today first, then yesterday, then the day before.
export const NEWS_INDEX: CaArticle[] = [
  ...NEWS_2026_11_14,
  ...NEWS_2026_11_13,
  ...NEWS_2026_11_12,
];

export const CA_DATES = [
  { iso: '2026-11-14', label: 'Today', longLabel: 'Saturday, 14 November 2026' },
  { iso: '2026-11-13', label: 'Yesterday', longLabel: 'Friday, 13 November 2026' },
  { iso: '2026-11-12', label: '12 Nov', longLabel: 'Thursday, 12 November 2026' },
];

// Unique categories present in the current briefings, alphabetically sorted.
export const CA_CATEGORIES: string[] = Array.from(
  new Set(NEWS_INDEX.map((article) => article.category)),
).sort();
