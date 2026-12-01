import { groupByDay, type CalendarBooking } from '../lib/bookings';
import { formatDayHeading } from '../lib/format';
import { toDateKey, weekDays } from '../lib/week';
import { BookingCard } from './BookingCard';

type Props = {
  weekStart: Date;
  bookings: CalendarBooking[];
  selectedId?: string;
  todayKey?: string;
  onSelect: (booking: CalendarBooking) => void;
};

export function WeekCalendar({ weekStart, bookings, selectedId, todayKey, onSelect }: Props) {
  const byDay = groupByDay(bookings);

  return (
    <div className="week-grid">
      {weekDays(weekStart).map((day) => {
        const key = toDateKey(day);
        const heading = formatDayHeading(day);
        const dayBookings = byDay.get(key) ?? [];
        return (
          <section key={key} className={`day-column${key === todayKey ? ' is-today' : ''}`} aria-label={heading} data-date={key}>
            <h2>{heading}</h2>
            {dayBookings.length === 0 && <p className="day-empty">No bookings</p>}
            {dayBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} selected={booking.id === selectedId} onSelect={onSelect} />
            ))}
          </section>
        );
      })}
    </div>
  );
}
