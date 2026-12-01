import type { Booking, Clinic, NewBooking } from '../shared/types';
import { toCalendarBooking, type CalendarBooking } from './lib/bookings';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = body.error ?? body.errors?.join(', ') ?? `HTTP ${response.status}`;
    throw new Error(message);
  }
  return body as T;
}

export function fetchClinic(): Promise<Clinic> {
  return request<Clinic>('/api/clinic');
}

export async function fetchBookings(from: string, to: string): Promise<CalendarBooking[]> {
  const params = new URLSearchParams({ from, to });
  const { bookings } = await request<{ bookings: Booking[] }>(`/api/bookings?${params}`);
  return bookings.map(toCalendarBooking);
}

export async function createBooking(input: NewBooking): Promise<CalendarBooking> {
  const booking = await request<Booking>('/api/bookings', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  });
  return toCalendarBooking(booking);
}
