import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { routeFetchTo, startApi, type RunningApi } from './helpers';
import { TIME_ZONES, useTimeZone } from './timezones';

describe.each(TIME_ZONES)('booking calendar with the browser in %s', (zone) => {
  useTimeZone(zone);

  let api: RunningApi;
  let restoreFetch: () => void;
  beforeAll(async () => {
    api = await startApi();
    restoreFetch = routeFetchTo(api.origin);
  });
  afterAll(async () => {
    restoreFetch();
    await api.close();
  });

  async function openDiary() {
    window.history.replaceState(null, '', '/');
    render(<App />);
    return screen.findByRole('region', { name: 'Tuesday 14 March' });
  }

  it('opens on the clinic week, Monday 13 to Sunday 19 March', async () => {
    await openDiary();
    const headings = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
    expect(headings.slice(0, 7)).toEqual([
      'Monday 13 March', 'Tuesday 14 March', 'Wednesday 15 March', 'Thursday 16 March',
      'Friday 17 March', 'Saturday 18 March', 'Sunday 19 March',
    ]);
  });

  function bookingIdsOn(day: string) {
    return within(screen.getByRole('region', { name: day })).queryAllByRole('button').map((card) => card.dataset.bookingId);
  }

  it('shows each booking under the day it is booked for', async () => {
    await openDiary();
    await screen.findByText('Daniel Mensah');
    expect({
      'Monday 13 March': bookingIdsOn('Monday 13 March'),
      'Tuesday 14 March': bookingIdsOn('Tuesday 14 March'),
      'Wednesday 15 March': bookingIdsOn('Wednesday 15 March'),
      'Saturday 18 March': bookingIdsOn('Saturday 18 March'),
      'Sunday 19 March': bookingIdsOn('Sunday 19 March'),
    }).toEqual({
      'Monday 13 March': ['BK-2031', 'BK-2032', 'BK-2033'],
      'Tuesday 14 March': ['BK-2041', 'BK-2042'],
      'Wednesday 15 March': ['BK-2051', 'BK-2052'],
      'Saturday 18 March': ['BK-2081'],
      'Sunday 19 March': [],
    });
  });

  it('shows the booked date in the booking details', async () => {
    await openDiary();
    await userEvent.click(await screen.findByText('Daniel Mensah'));
    expect(screen.getByTestId('booking-when')).toHaveTextContent('Tuesday 14 March 2028 · 09:30–10:00');
  });

  it('puts a new booking on the date the receptionist picked', async () => {
    await openDiary();
    const form = screen.getByRole('form', { name: 'New booking' });
    const dateInput = form.querySelector('input[type="date"]') as HTMLInputElement;
    await act(async () => {
      await userEvent.clear(dateInput);
      await userEvent.type(dateInput, '2028-03-16');
    });
    await userEvent.clear(within(form).getByLabelText('Start'));
    await userEvent.type(within(form).getByLabelText('Start'), `1${TIME_ZONES.indexOf(zone)}:15`);
    await userEvent.type(within(form).getByLabelText('Patient'), `Walk-in ${zone}`);
    await userEvent.click(within(form).getByRole('button', { name: 'Add booking' }));

    expect(await screen.findByTestId('booking-when')).toHaveTextContent('Thursday 16 March 2028');
    const card = await screen.findByRole('button', { name: new RegExp(`Walk-in ${zone}`) });
    expect(card.closest('section')).toHaveAccessibleName('Thursday 16 March');
  });
});
