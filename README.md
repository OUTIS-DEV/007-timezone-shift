# CompileFox — Yesterday's Bookings

Northgate Physio's booking calendar works perfectly for the receptionists in London. Since the clinic opened a desk for its New York partner practice, staff there see every appointment one day early: Tuesday's patients sit under Monday, and Monday's first appointments vanish from the week altogether. Find out why the same booking lands on different days in different places, and fix it without changing the API.

This project is intentionally broken. Everything you need is on your machine: no database, no external services.

## Requirements

- Node.js 20+ (22 recommended)
- npm

## Start locally

From this project root:

```bash
npm ci
cp .env.example .env
npm run api        # terminal 1: bookings API on 127.0.0.1:3007
npm run dev        # terminal 2: calendar on http://localhost:5173
```

The API serves a deterministic diary for the week of Monday 13 March 2028 (the clinic's demo "today" is Tuesday 14 March, set by `CLINIC_TODAY` in `.env`). You can open a particular week with `?week=2028-03-20`.

Try the API directly:

```bash
curl "http://127.0.0.1:3007/api/clinic"
curl "http://127.0.0.1:3007/api/bookings?from=2028-03-13&to=2028-03-19"
```

## Incident

Support ticket from the New York desk:

> Booking BK-2041 (Daniel Mensah, 09:30 with Priya Shah) is for Tuesday 14 March. London sees it on Tuesday. We see it on **Monday 13 March**, and the details panel says "Monday 13 March 2028 · 09:30–10:00". When we add a booking for Thursday it appears under Wednesday. The API response says `"date": "2028-03-14"`.

To see what New York sees, change your browser's time zone: in Chrome DevTools open **More tools → Sensors**, set **Location** to a custom location and set its **Timezone ID** to `America/New_York`, then reload. Compare with `Europe/London` and `Asia/Tokyo`.

## API

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/clinic` | clinic name, demo `today`, therapists and services |
| GET | `/api/bookings?from=YYYY-MM-DD&to=YYYY-MM-DD` | inclusive range, sorted by date then start |
| POST | `/api/bookings` | `{ date, start, durationMinutes, patient, service, therapist }` → 201, 400 or 409 |

`date` is a day in the clinic diary (`YYYY-MM-DD`) and `start` is a wall-clock time (`HH:MM`). Keep the API contract as it is.

## Tests

```bash
npm test
```

The tests switch the time zone (`process.env.TZ`) and run the same checks as a receptionist in London, Tokyo, New York and Los Angeles. The API and week-arithmetic tests pass on the starter. The calendar tests are expected to fail for the zones west of UTC until the bug is fixed. Read the failure diffs: they show which column each booking landed in.

`npm run typecheck` checks the TypeScript.

## Project map

- `server/` — Express API, validation, in-memory store and seed diary
- `shared/types.ts` — the `Booking` shape shared by API and app
- `src/lib/week.ts` — week arithmetic for the grid (Monday-to-Sunday, local days)
- `src/lib/bookings.ts` — turns API bookings into calendar bookings and groups them by day
- `src/lib/format.ts` — date and time labels
- `src/components/` — week grid, booking cards, details panel, new-booking form
- `tests/` — API, week and calendar contracts, run in several time zones

## Hints

1. The API returns the right date. Follow BK-2041 from the JSON response to the column it is drawn in. Where does `"2028-03-14"` stop being a string?
2. In a Node REPL, run `new Date('2028-03-14').toString()` with `TZ=America/New_York node` and with `TZ=Europe/London node`. What instant does that string stand for?
3. A diary date is not a moment in time. Build the calendar day from its year, month and day parts (the grid already does this for `?week=`), or keep everything in UTC from parsing to display.
