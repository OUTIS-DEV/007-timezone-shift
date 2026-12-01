import type { CalendarBooking } from '../lib/bookings';
import { endTime } from '../lib/format';

type Props = { booking: CalendarBooking; selected: boolean; onSelect: (booking: CalendarBooking) => void };

export function BookingCard({ booking, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      className={`booking-card${selected ? ' is-selected' : ''}`}
      aria-pressed={selected}
      data-booking-id={booking.id}
      onClick={() => onSelect(booking)}
    >
      <span className="booking-time">{booking.start}–{endTime(booking.start, booking.durationMinutes)}</span>
      <span className="booking-patient">{booking.patient}</span>
      <span className="booking-service">{booking.service} · {booking.therapist}</span>
    </button>
  );
}
