// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startApi, type RunningApi } from './helpers';

let api: RunningApi;
beforeAll(async () => { api = await startApi(); });
afterAll(async () => { await api.close(); });

async function getJson(path: string) {
  const response = await fetch(`${api.origin}${path}`);
  return { status: response.status, body: await response.json() };
}

async function postJson(path: string, payload: unknown) {
  const response = await fetch(`${api.origin}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return { status: response.status, body: await response.json() };
}

describe('bookings API contract', () => {
  it('describes the clinic and its demo "today"', async () => {
    const { status, body } = await getJson('/api/clinic');
    expect(status).toBe(200);
    expect(body).toMatchObject({ name: 'Northgate Physio', today: '2028-03-14' });
    expect(body.therapists).toHaveLength(3);
  });

  it('returns the bookings of an inclusive date range, sorted by date then start', async () => {
    const { status, body } = await getJson('/api/bookings?from=2028-03-13&to=2028-03-19');
    expect(status).toBe(200);
    expect(body.bookings).toHaveLength(11);
    expect(body.bookings[0]).toMatchObject({ id: 'BK-2031', date: '2028-03-13', start: '08:30' });
    expect(body.bookings.at(-1)).toMatchObject({ id: 'BK-2081', date: '2028-03-18' });
    expect(body.bookings.find((booking: { id: string }) => booking.id === 'BK-2041')).toMatchObject({ date: '2028-03-14', start: '09:30' });
  });

  it('stores and returns calendar dates exactly as they were sent', async () => {
    const created = await postJson('/api/bookings', {
      date: '2028-03-16', start: '14:00', durationMinutes: 30, patient: 'Ruth Adeyemi', service: 'Follow-up', therapist: 'Priya Shah',
    });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({ date: '2028-03-16', start: '14:00' });
    const { body } = await getJson('/api/bookings?from=2028-03-16&to=2028-03-16');
    expect(body.bookings.map((booking: { id: string }) => booking.id)).toContain(created.body.id);
  });

  it('rejects invalid ranges, invalid bookings and double bookings', async () => {
    expect((await getJson('/api/bookings?from=2028-03-19&to=2028-03-13')).status).toBe(400);
    expect((await getJson('/api/bookings?from=2028-02-30&to=2028-03-01')).status).toBe(400);
    expect((await postJson('/api/bookings', { date: '14/03/2028', start: '9am' })).status).toBe(400);
    const clash = await postJson('/api/bookings', {
      date: '2028-03-14', start: '09:30', durationMinutes: 30, patient: 'Someone Else', service: 'Follow-up', therapist: 'Priya Shah',
    });
    expect(clash.status).toBe(409);
  });
});
