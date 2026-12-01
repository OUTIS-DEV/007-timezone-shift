import { useCallback, useEffect, useState } from 'react';
import type { Clinic, NewBooking } from '../shared/types';
import { createBooking, fetchBookings, fetchClinic } from './api';
import type { CalendarBooking } from './lib/bookings';
import { addDays, dateFromKey, startOfWeek, toDateKey } from './lib/week';
import { BookingDetails } from './components/BookingDetails';
import { NewBookingForm } from './components/NewBookingForm';
import { WeekCalendar } from './components/WeekCalendar';
import { WeekNav } from './components/WeekNav';

function weekFromAddressBar(): Date | null {
  const param = new URLSearchParams(window.location.search).get('week');
  return param ? dateFromKey(param) : null;
}

export function App() {
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [weekStart, setWeekStart] = useState<Date | null>(null);
  const [bookings, setBookings] = useState<CalendarBooking[]>([]);
  const [selected, setSelected] = useState<CalendarBooking | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchClinic()
      .then((loaded) => {
        setClinic(loaded);
        const today = dateFromKey(loaded.today) ?? new Date();
        setWeekStart(startOfWeek(weekFromAddressBar() ?? today));
      })
      .catch((cause: Error) => setError(cause.message));
  }, []);

  const load = useCallback(async (start: Date) => {
    try {
      setBookings(await fetchBookings(toDateKey(start), toDateKey(addDays(start, 6))));
      setError('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load bookings');
    }
  }, []);

  useEffect(() => {
    if (weekStart) void load(weekStart);
  }, [weekStart, load]);

  async function handleCreate(input: NewBooking) {
    const booking = await createBooking(input);
    setSelected(booking);
    if (weekStart) await load(weekStart);
  }

  if (error && !clinic) return <main className="app"><p role="alert">{error}</p></main>;
  if (!clinic || !weekStart) return <main className="app"><p>Loading diary…</p></main>;

  return (
    <main className="app">
      <header className="app-header">
        <h1>{clinic.name} · Bookings</h1>
        <WeekNav
          weekStart={weekStart}
          onChange={setWeekStart}
          onToday={() => setWeekStart(startOfWeek(dateFromKey(clinic.today) ?? new Date()))}
        />
      </header>
      {error && <p role="alert">{error}</p>}
      <div className="layout">
        <WeekCalendar
          weekStart={weekStart}
          bookings={bookings}
          selectedId={selected?.id}
          todayKey={clinic.today}
          onSelect={setSelected}
        />
        <div className="sidebar">
          {selected && <BookingDetails booking={selected} onClose={() => setSelected(null)} />}
          <NewBookingForm clinic={clinic} defaultDate={clinic.today} onCreate={handleCreate} />
        </div>
      </div>
    </main>
  );
}
