export interface BriefIssue {
  number: number;
  title: string;
  state: string;
  user?: { login: string } | null;
  pull_request?: unknown;
}
export const BRIEF_TITLE: RegExp;
export function weeksMissed(latest: string, week: string): number | null;
export function standing(latest: { slug: string; date: string }, count: number, week: string): string;
export function superseded<T extends BriefIssue>(issues: T[], week: string): T[];
