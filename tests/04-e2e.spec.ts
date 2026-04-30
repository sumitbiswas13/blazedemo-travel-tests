import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FlightsPage } from '../pages/FlightsPage';
import { BookingPage } from '../pages/BookingPage';
import { ConfirmationPage } from '../pages/ConfirmationPage';
import { DEFAULT_ROUTE, PASSENGER } from '../test-data/flights';
async function fullBooking(page: import('@playwright/test').Page) {
  const h = new HomePage(page); await h.goto(); await h.searchFlight(DEFAULT_ROUTE.from, DEFAULT_ROUTE.to);
  await new FlightsPage(page).selectFirstFlight();
  const b = new BookingPage(page); await b.fillPassengerDetails(PASSENGER); await b.submitBooking();
}
test.describe('E2E — Full Booking Journey', () => {
  test('@smoke complete flight booking end to end', async ({ page }) => {
    await fullBooking(page); await new ConfirmationPage(page).assertBookingConfirmed();
  });
  test('confirmation shows thank you message', async ({ page }) => {
    await fullBooking(page); await expect(page.locator('h1')).toContainText('Thank you');
  });
  test('confirmation has a booking ID', async ({ page }) => {
    await fullBooking(page);
    const id = await new ConfirmationPage(page).getConfirmationId();
    expect(id.length).toBeGreaterThan(0);
  });
});
