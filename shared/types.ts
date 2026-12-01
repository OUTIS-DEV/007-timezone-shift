/**
 * Shapes shared by the API and the calendar.
 *
 * `date` is a calendar date in the clinic's diary ('YYYY-MM-DD') and `start`
 * is a wall-clock time ('HH:MM'). Neither is an instant: a booking on
 * 2028-03-14 at 09:30 means 09:30 on 14 March wherever the receptionist is.
 */
export type Booking = {
  id: string;
  date: string;
  start: string;
  durationMinutes: number;
  patient: string;
  service: string;
  therapist: string;
};

export type NewBooking = Omit<Booking, 'id'>;

export type Clinic = {
  name: string;
  today: string;
  therapists: string[];
  services: string[];
};
