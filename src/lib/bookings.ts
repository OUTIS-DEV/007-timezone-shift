import type { Booking } from '../../shared/types';
import { toDateKey } from './week';

/** A booking from the API, with its day ready for the calendar grid. */
export type CalendarBooking = Booking & { day: Date };

export function toCalendarBooking(booking: Booking): CalendarBooking {
  return { ...booking, day: new Date(booking.date) };
}

/** Bookings grouped under their calendar day ('YYYY-MM-DD'), earliest start first. */
export function groupByDay(bookings: CalendarBooking[]): Map<string, CalendarBooking[]> {
  const days = new Map<string, CalendarBooking[]>();
  for (const booking of bookings) {
    const key = toDateKey(booking.day);
    const list = days.get(key) ?? [];
    list.push(booking);
    days.set(key, list);
  }
  for (const list of days.values()) list.sort((a, b) => a.start.localeCompare(b.start));
  return days;
}
