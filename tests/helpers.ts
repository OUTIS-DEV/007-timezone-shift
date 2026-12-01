import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { createApp } from '../server/app';
import { createBookingStore } from '../server/bookings';

export type RunningApi = { origin: string; close: () => Promise<void> };

/** Starts the real API on a free port with a fresh copy of the seed diary. */
export async function startApi(today = '2028-03-14'): Promise<RunningApi> {
  const app = createApp(createBookingStore(), today);
  const server: Server = await new Promise((resolve) => {
    const listening = app.listen(0, '127.0.0.1', () => resolve(listening));
  });
  const { port } = server.address() as AddressInfo;
  return {
    origin: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve()))),
  };
}

/** Lets the app's relative fetch('/api/...') calls reach the test API. */
export function routeFetchTo(origin: string): () => void {
  const realFetch = globalThis.fetch;
  globalThis.fetch = ((input: RequestInfo | URL, init?: RequestInit) =>
    realFetch(typeof input === 'string' && input.startsWith('/') ? `${origin}${input}` : input, init)) as typeof fetch;
  return () => {
    globalThis.fetch = realFetch;
  };
}
