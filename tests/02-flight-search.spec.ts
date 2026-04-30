import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FlightsPage } from '../pages/FlightsPage';
import { DEFAULT_ROUTE, ROUTES } from '../test-data/flights';
test.describe('Flight Search — Results Page', () => {
  test('@smoke search returns flights table', async ({ page }) => {
    const h = new HomePage(page); await h.goto(); await h.searchFlight(DEFAULT_ROUTE.from, DEFAULT_ROUTE.to);
    const f = new FlightsPage(page); await f.assertPageLoaded();
    expect(await f.getFlightCount()).toBeGreaterThan(0);
  });
  test('different route also returns results', async ({ page }) => {
    const h = new HomePage(page); await h.goto(); await h.searchFlight(ROUTES[1].from, ROUTES[1].to);
    const f = new FlightsPage(page); await f.assertPageLoaded();
    expect(await f.getFlightCount()).toBeGreaterThan(0);
  });
  test('choose flight button is present', async ({ page }) => {
    const h = new HomePage(page); await h.goto(); await h.searchFlight(DEFAULT_ROUTE.from, DEFAULT_ROUTE.to);
    expect(await page.locator('input[type="submit"]').count()).toBeGreaterThan(0);
  });
});
