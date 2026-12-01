import type { Booking, NewBooking } from '../shared/types.js';
import { SEED_BOOKINGS } from './seed.js';

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isCalendarDate(value: unknown): value is string {
  if (typeof value !== 'string' || !DATE.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  // Reject 2028-02-31 and friends without involving any time zone.
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth;
}

export function validateNewBooking(input: unknown): { booking?: NewBooking; errors: string[] } {
  const errors: string[] = [];
  const body = (input ?? {}) as Record<string, unknown>;
  if (!isCalendarDate(body.date)) errors.push('date must be a calendar date (YYYY-MM-DD)');
  if (typeof body.start !== 'string' || !TIME.test(body.start)) errors.push('start must be a time (HH:MM)');
  const duration = Number(body.durationMinutes);
  if (!Number.isInteger(duration) || duration < 15 || duration > 120) errors.push('durationMinutes must be 15–120');
  for (const field of ['patient', 'service', 'therapist'] as const) {
    if (typeof body[field] !== 'string' || !String(body[field]).trim()) errors.push(`${field} is required`);
  }
  if (errors.length) return { errors };
  return {
    errors,
    booking: {
      date: body.date as string,
      start: body.start as string,
      durationMinutes: duration,
      patient: String(body.patient).trim(),
      service: String(body.service).trim(),
      therapist: String(body.therapist).trim(),
    },
  };
}

function byDateThenStart(a: Booking, b: Booking): number {
  // Plain string comparison is correct for zero-padded dates and times.
  return a.date.localeCompare(b.date) || a.start.localeCompare(b.start) || a.id.localeCompare(b.id);
}

export function createBookingStore(seed: Booking[] = SEED_BOOKINGS) {
  const bookings = seed.map((booking) => ({ ...booking }));
  let nextId = 3001;

  return {
    /** Bookings with from <= date <= to, both inclusive calendar dates. */
    list(from: string, to: string): Booking[] {
      return bookings.filter((booking) => booking.date >= from && booking.date <= to).sort(byDateThenStart);
    },
    add(input: NewBooking): Booking | { clash: Booking } {
      const clash = bookings.find((booking) => booking.date === input.date && booking.start === input.start && booking.therapist === input.therapist);
      if (clash) return { clash };
      const booking: Booking = { id: `BK-${nextId++}`, ...input };
      bookings.push(booking);
      return booking;
    },
  };
}

export type BookingStore = ReturnType<typeof createBookingStore>;
