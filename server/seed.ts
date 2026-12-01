import type { Booking } from '../shared/types.js';

export const THERAPISTS = ['Priya Shah', 'Tom Okafor', 'Elin Hughes'];
export const SERVICES = ['Initial assessment', 'Follow-up', 'Sports massage', 'Rehab class'];

/** Deterministic diary for the week of Monday 13 March 2028. */
export const SEED_BOOKINGS: Booking[] = [
  { id: 'BK-2031', date: '2028-03-13', start: '08:30', durationMinutes: 45, patient: 'Hannah Lewis', service: 'Initial assessment', therapist: 'Priya Shah' },
  { id: 'BK-2032', date: '2028-03-13', start: '10:00', durationMinutes: 30, patient: 'Marcus Bell', service: 'Follow-up', therapist: 'Tom Okafor' },
  { id: 'BK-2033', date: '2028-03-13', start: '16:15', durationMinutes: 60, patient: 'Aoife Byrne', service: 'Sports massage', therapist: 'Elin Hughes' },
  { id: 'BK-2041', date: '2028-03-14', start: '09:30', durationMinutes: 30, patient: 'Daniel Mensah', service: 'Follow-up', therapist: 'Priya Shah' },
  { id: 'BK-2042', date: '2028-03-14', start: '13:00', durationMinutes: 45, patient: 'Sofia Rossi', service: 'Initial assessment', therapist: 'Tom Okafor' },
  { id: 'BK-2051', date: '2028-03-15', start: '11:00', durationMinutes: 30, patient: 'Gareth Price', service: 'Follow-up', therapist: 'Elin Hughes' },
  { id: 'BK-2052', date: '2028-03-15', start: '18:00', durationMinutes: 60, patient: 'Evening group', service: 'Rehab class', therapist: 'Tom Okafor' },
  { id: 'BK-2061', date: '2028-03-16', start: '09:00', durationMinutes: 45, patient: 'Leila Haddad', service: 'Initial assessment', therapist: 'Elin Hughes' },
  { id: 'BK-2071', date: '2028-03-17', start: '12:30', durationMinutes: 30, patient: 'Owen Clarke', service: 'Follow-up', therapist: 'Priya Shah' },
  { id: 'BK-2072', date: '2028-03-17', start: '15:00', durationMinutes: 60, patient: 'Nadia Kowalski', service: 'Sports massage', therapist: 'Tom Okafor' },
  { id: 'BK-2081', date: '2028-03-18', start: '10:00', durationMinutes: 60, patient: 'Saturday group', service: 'Rehab class', therapist: 'Elin Hughes' },
  { id: 'BK-2091', date: '2028-03-20', start: '08:30', durationMinutes: 30, patient: 'Hannah Lewis', service: 'Follow-up', therapist: 'Priya Shah' },
];
