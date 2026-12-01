import express from 'express';
import type { Clinic } from '../shared/types.js';
import { createBookingStore, isCalendarDate, validateNewBooking, type BookingStore } from './bookings.js';
import { config } from './config.js';
import { SERVICES, THERAPISTS } from './seed.js';

export function createApp(store: BookingStore = createBookingStore(), today = config.clinicToday) {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/clinic', (_req, res) => {
    const clinic: Clinic = { name: 'Northgate Physio', today, therapists: THERAPISTS, services: SERVICES };
    res.json(clinic);
  });

  app.get('/api/bookings', (req, res) => {
    const { from, to } = req.query;
    if (!isCalendarDate(from) || !isCalendarDate(to) || from > to) {
      res.status(400).json({ error: 'from and to must be calendar dates (YYYY-MM-DD) with from <= to' });
      return;
    }
    res.json({ from, to, bookings: store.list(from, to) });
  });

  app.post('/api/bookings', (req, res) => {
    const { booking, errors } = validateNewBooking(req.body);
    if (!booking) {
      res.status(400).json({ errors });
      return;
    }
    const result = store.add(booking);
    if ('clash' in result) {
      res.status(409).json({ error: `${booking.therapist} already has ${result.clash.id} at ${booking.start} on ${booking.date}` });
      return;
    }
    console.log(`[bookings] created ${result.id} date=${result.date} start=${result.start} therapist="${result.therapist}"`);
    res.status(201).json(result);
  });

  return app;
}
