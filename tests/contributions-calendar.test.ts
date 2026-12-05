import { describe, expect, it } from 'vitest';
import { monthLabels, toWeeks, type Day } from '../src/lib/contributions-calendar';

const day = (date: string, level = 0): Day => ({ date, count: level, level });

describe('toWeeks', () => {
  it('groups days into Sunday-first columns of seven', () => {
    // 2025-11-30 is a Sunday
    const days = Array.from({ length: 14 }, (_, i) =>
      day(new Date(Date.UTC(2025, 10, 30 + i)).toISOString().slice(0, 10)),
    );
    const weeks = toWeeks(days);
    expect(weeks).toHaveLength(2);
    expect(weeks[0][0]?.date).toBe('2025-11-30');
    expect(weeks[1][6]?.date).toBe('2025-12-13');
  });

  it('pads a first week that does not start on Sunday with nulls', () => {
    // 2025-12-03 is a Wednesday
    const weeks = toWeeks([day('2025-12-03'), day('2025-12-04')]);
    expect(weeks).toHaveLength(1);
    expect(weeks[0].slice(0, 3)).toEqual([null, null, null]);
    expect(weeks[0][3]?.date).toBe('2025-12-03');
    expect(weeks[0][4]?.date).toBe('2025-12-04');
    expect(weeks[0][6]).toBeNull();
  });

  it('returns no weeks for no days', () => {
    expect(toWeeks([])).toEqual([]);
  });
});

describe('monthLabels', () => {
  it('labels the first week column of each month and leaves the rest blank', () => {
    const days = Array.from({ length: 35 }, (_, i) =>
      day(new Date(Date.UTC(2025, 10, 30 + i)).toISOString().slice(0, 10)),
    );
    // weeks start Nov 30, Dec 7, Dec 14, Dec 21, Dec 28
    expect(monthLabels(toWeeks(days))).toEqual(['', 'Dec', '', '', '']);
  });

  it('labels the first column when its month spans at least three columns', () => {
    const days = Array.from({ length: 35 }, (_, i) =>
      day(new Date(Date.UTC(2026, 0, 4 + i)).toISOString().slice(0, 10)),
    );
    // weeks start Jan 4, Jan 11, Jan 18, Jan 25, Feb 1
    expect(monthLabels(toWeeks(days))).toEqual(['Jan', '', '', '', 'Feb']);
  });
});
