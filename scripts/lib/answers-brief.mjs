// What the weekly answer hub brief (.github/workflows/answers-weekly.yml) says
// about the weeks behind it. Eight briefs once stood open side by side with no
// page written and every run green, so each new brief now counts the weeks
// missed and closes the ones it replaces. Pure: the workflow does the calls.

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
export const BRIEF_TITLE = /^Answer hub brief: week of (\d{4}-\d{2}-\d{2})$/;

const mondayOf = (day) => {
  const date = new Date(`${day}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;
  return date.getTime() - ((date.getUTCDay() + 6) % 7) * 24 * 60 * 60 * 1000;
};

/** Whole weeks, before the week starting `week`, in which no page was published. Null when the last date is unknown. */
export function weeksMissed(latest, week) {
  const from = mondayOf(latest);
  const to = mondayOf(week);
  if (from === null || to === null) return null;
  return Math.max(0, Math.round((to - from) / WEEK_MS) - 1);
}

/** The first lines of the brief: what is behind, before what is next. */
export function standing(latest, count, week) {
  const missed = weeksMissed(latest.date, week);
  const last = `The newest of ${count} live pages is \`${latest.slug}\`, published ${latest.date}.`;
  if (missed === null) return last;
  if (missed === 0) return `No week missed. ${last}`;
  return `**${missed} ${missed === 1 ? "week" : "weeks"} missed: no page since ${latest.date}.** ${last}`;
}

/** The open briefs an issue replaces: this workflow's own, for an earlier week. Never a person's issue. */
export function superseded(issues, week) {
  return issues.filter((issue) => {
    const named = BRIEF_TITLE.exec(issue.title);
    return Boolean(named) && !issue.pull_request && issue.state === "open"
      && issue.user?.login === "github-actions[bot]" && named[1] < week;
  });
}
