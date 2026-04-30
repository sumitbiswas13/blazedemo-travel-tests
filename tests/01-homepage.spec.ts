import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CITIES_FROM } from '../test-data/flights';
test.describe('Homepage — Flight Search Form', () => {
  test('@smoke homepage loads with title and search form', async ({ page }) => {
    const h = new HomePage(page); await h.goto(); await h.assertPageLoaded();
  });
  test('from city dropdown has expected options', async ({ page }) => {
    const h = new HomePage(page); await h.goto();
    const options = await h.getFromCityOptions();
    for (const city of CITIES_FROM) expect(options.some(o => o.includes(city))).toBe(true);
  });
});
