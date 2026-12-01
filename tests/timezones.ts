import { afterAll, beforeAll } from 'vitest';

/**
 * The receptionists who reported the incident work in these zones. Node
 * re-reads process.env.TZ when it is assigned, so each describe block below
 * really runs with that zone as the "browser" time zone.
 */
export const TIME_ZONES = [
  'Europe/London',
  'Asia/Tokyo',
  'America/New_York',
  'America/Los_Angeles',
] as const;

export function useTimeZone(zone: string) {
  let previous: string | undefined;
  beforeAll(() => {
    previous = process.env.TZ;
    process.env.TZ = zone;
  });
  afterAll(() => {
    process.env.TZ = previous ?? 'UTC';
  });
}
