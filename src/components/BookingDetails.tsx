import type { CalendarBooking } from '../lib/bookings';
import { endTime, formatLongDate } from '../lib/format';

export function BookingDetails({ booking, onClose }: { booking: CalendarBooking; onClose: () => void }) {
  return (
    <aside className="booking-details" aria-label={`Booking ${booking.id}`}>
      <header>
        <h2>{booking.patient}</h2>
        <button type="button" className="link-button" onClick={onClose}>Close</button>
      </header>
      <dl>
        <dt>Reference</dt>
        <dd>{booking.id}</dd>
        <dt>When</dt>
        <dd data-testid="booking-when">
          {formatLongDate(booking.day)} · {booking.start}–{endTime(booking.start, booking.durationMinutes)}
        </dd>
        <dt>Service</dt>
        <dd>{booking.service}</dd>
        <dt>Therapist</dt>
        <dd>{booking.therapist}</dd>
      </dl>
    </aside>
  );
}
