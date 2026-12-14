/**
 * National impact and brand-legacy entries.
 *
 * The section only renders when this list has at least one entry, so an empty
 * file never leaves an empty shell on the public page. Non-engineers can add
 * entries here without touching components.
 */
export interface ImpactEntry {
  id: string;
  title: string;
  /** ISO date, e.g. "2026-05-01". */
  date: string;
  description: string;
  /** Optional path to an approved photo in /public. */
  photo?: string;
  /** Optional short label such as "Campus activation". */
  tag?: string;
}

export const IMPACT_ENTRIES: ImpactEntry[] = [];
