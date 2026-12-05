export interface Day {
  date: string; // YYYY-MM-DD
  count: number;
  level: number; // 0–4
}

export type Week = (Day | null)[];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Group consecutive days into Sunday-first columns of seven, padding with nulls. */
export function toWeeks(days: Day[]): Week[] {
  if (days.length === 0) return [];
  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (Day | null)[] = [...Array<null>(lead).fill(null), ...days];
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: Week[] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** One label per week column: the month name where a new month starts, else ''. */
export function monthLabels(weeks: Week[]): string[] {
  const months = weeks.map((week) => {
    const first = week.find((d): d is Day => d !== null);
    return first ? Number(first.date.slice(5, 7)) - 1 : -1;
  });
  return months.map((m, i) => {
    if (m < 0) return '';
    if (i === 0) {
      // Only label the first column if its month runs long enough not to collide with the next label.
      const span = months.findIndex((x) => x !== m);
      return span === -1 || span >= 3 ? MONTHS[m] : '';
    }
    return m !== months[i - 1] ? MONTHS[m] : '';
  });
}
