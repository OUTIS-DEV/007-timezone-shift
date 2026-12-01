const dayHeading = () => new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const longDate = () => new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const shortDate = () => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

/** "Tuesday 14 March" */
export function formatDayHeading(date: Date): string {
  return dayHeading().format(date).replace(',', '');
}

/** "Tuesday 14 March 2028" */
export function formatLongDate(date: Date): string {
  return longDate().format(date).replace(',', '');
}

/** "13 Mar – 19 Mar 2028" */
export function formatWeekRange(first: Date, last: Date): string {
  return `${shortDate().format(first)} – ${shortDate().format(last)} ${last.getFullYear()}`;
}

/** "09:30" + 45 minutes = "10:15" */
export function endTime(start: string, durationMinutes: number): string {
  const [hours, minutes] = start.split(':').map(Number);
  const total = hours * 60 + minutes + durationMinutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
