import { useState, type FormEvent } from 'react';
import type { Clinic, NewBooking } from '../../shared/types';

type Props = { clinic: Clinic; defaultDate: string; onCreate: (input: NewBooking) => Promise<void> };

export function NewBookingForm({ clinic, defaultDate, onCreate }: Props) {
  const [date, setDate] = useState(defaultDate);
  const [start, setStart] = useState('09:00');
  const [durationMinutes, setDuration] = useState(30);
  const [patient, setPatient] = useState('');
  const [service, setService] = useState(clinic.services[0]);
  const [therapist, setTherapist] = useState(clinic.therapists[0]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      // <input type="date"> already gives a plain 'YYYY-MM-DD' calendar date.
      await onCreate({ date, start, durationMinutes, patient, service, therapist });
      setPatient('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save the booking');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="new-booking" onSubmit={submit} aria-label="New booking">
      <h2>New booking</h2>
      <label>Date<input type="date" value={date} required onChange={(event) => setDate(event.target.value)} /></label>
      <label>Start<input type="time" value={start} step={900} required onChange={(event) => setStart(event.target.value)} /></label>
      <label>
        Length
        <select value={durationMinutes} onChange={(event) => setDuration(Number(event.target.value))}>
          {[15, 30, 45, 60, 90].map((minutes) => <option key={minutes} value={minutes}>{minutes} min</option>)}
        </select>
      </label>
      <label>Patient<input value={patient} required onChange={(event) => setPatient(event.target.value)} /></label>
      <label>
        Service
        <select value={service} onChange={(event) => setService(event.target.value)}>
          {clinic.services.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label>
        Therapist
        <select value={therapist} onChange={(event) => setTherapist(event.target.value)}>
          {clinic.therapists.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      {error && <p role="alert" className="form-error">{error}</p>}
      <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Add booking'}</button>
    </form>
  );
}
