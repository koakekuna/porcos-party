import type { Week } from './types';

export function findCurrentWeekIdx(weeks: Week[], today = new Date()): number {
  // First: any week where start ≤ today ≤ end
  for (let i = 0; i < weeks.length; i++) {
    const s = new Date(weeks[i].start + 'T00:00:00');
    const e = new Date(weeks[i].end   + 'T23:59:59');
    if (today >= s && today <= e) return i;
  }
  // Second: next upcoming week
  for (let i = 0; i < weeks.length; i++) {
    if (today < new Date(weeks[i].start + 'T00:00:00')) return i;
  }
  // Fallback: most recent past
  return weeks.length - 1;
}
