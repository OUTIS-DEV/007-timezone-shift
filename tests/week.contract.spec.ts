import { describe, expect, it } from 'vitest';
import { formatDayHeading, formatWeekRange } from '../src/lib/format';
import { addDays, dateFromKey, startOfWeek, toDateKey, weekDays } from '../src/lib/week';
import { TIME_ZONES, useTimeZone } from './timezones';

describe.each(TIME_ZONES)('week arithmetic in %s', (zone) => {
  useTimeZone(zone);

  it('turns a date key into local midnight of that day and back', () => {
    const date = dateFromKey('2028-03-14')!;
    expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getHours()]).toEqual([2028, 2, 14, 0]);
    expect(toDateKey(date)).toBe('2028-03-14');
    expect(dateFromKey('2028-02-30')).toBeNull();
  });

  it('builds Monday-to-Sunday weeks, including across daylight-saving changes', () => {
    const monday = startOfWeek(dateFromKey('2028-03-14')!);
    expect(toDateKey(monday)).toBe('2028-03-13');
    expect(weekDays(monday).map(toDateKey)).toEqual([
      '2028-03-13', '2028-03-14', '2028-03-15', '2028-03-16', '2028-03-17', '2028-03-18', '2028-03-19',
    ]);
    // US clocks change on 12 March 2028, UK clocks on 26 March 2028.
    expect(weekDays(dateFromKey('2028-03-06')!).map(toDateKey).at(-1)).toBe('2028-03-12');
    expect(toDateKey(addDays(dateFromKey('2028-03-20')!, 7))).toBe('2028-03-27');
    expect(formatDayHeading(monday)).toBe('Monday 13 March');
    expect(formatWeekRange(monday, addDays(monday, 6))).toBe('13 Mar – 19 Mar 2028');
  });
});
