import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FlightsPage } from '../pages/FlightsPage';
import { BookingPage } from '../pages/BookingPage';
import { DEFAULT_ROUTE, PASSENGER } from '../test-data/flights';
async function nav(page: import('@playwright/test').Page) {
  const h = new HomePage(page); await h.goto(); await h.searchFlight(DEFAULT_ROUTE.from, DEFAULT_ROUTE.to);
  await new FlightsPage(page).selectFirstFlight();
}
test.describe('Booking — Passenger Details Form', () => {
  test('@smoke booking page loads after selecting a flight', async ({ page }) => {
    await nav(page); await new BookingPage(page).assertPageLoaded();
  });
  test('booking form has all required input fields', async ({ page }) => {
    await nav(page);
    await expect(page.locator('input[id="inputName"]')).toBeVisible();
    await expect(page.locator('input[id="address"]')).toBeVisible();
    await expect(page.locator('input[id="creditCardNumber"]')).toBeVisible();
  });
});
