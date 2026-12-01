import { formatWeekRange } from '../lib/format';
import { addDays } from '../lib/week';

type Props = { weekStart: Date; onChange: (weekStart: Date) => void; onToday: () => void };

export function WeekNav({ weekStart, onChange, onToday }: Props) {
  return (
    <nav className="week-nav" aria-label="Week">
      <button type="button" onClick={() => onChange(addDays(weekStart, -7))}>‹ Previous week</button>
      <strong aria-live="polite">{formatWeekRange(weekStart, addDays(weekStart, 6))}</strong>
      <button type="button" onClick={() => onChange(addDays(weekStart, 7))}>Next week ›</button>
      <button type="button" className="link-button" onClick={onToday}>This week</button>
    </nav>
  );
}
