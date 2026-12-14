/**
 * National Core Committee rosters for /launchpad#committee.
 *
 * Both lists are empty on purpose. The live site says rosters and profiles are
 * under curation, so the page shows that message instead of invented names.
 * When the team is ready:
 *   1. add a tenure to COMMITTEE_TENURES (id + label shown on the tab),
 *   2. add members whose `tenureId` matches that tenure id.
 */

export interface CommitteeTenure {
  id: string;
  /** Tab label, e.g. "2025–26". */
  label: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  /** Must match a tenures[].id entry. */
  tenureId: string;
  /** Optional short tag shown above the name. */
  trait?: string;
  /** Optional path to an approved photo in /public. */
  photo?: string;
}

export const COMMITTEE_TENURES: CommitteeTenure[] = [];
export const COMMITTEE_MEMBERS: CommitteeMember[] = [];
