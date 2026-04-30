import { Page, expect } from '@playwright/test';

export class FlightsPage {
  constructor(private page: Page) {}

  async assertPageLoaded() {
    await expect(this.page).toHaveTitle(/BlazeDemo/);
    await expect(this.page.locator('table')).toBeVisible();
  }

  async getFlightCount(): Promise<number> {
    return this.page.locator('table tbody tr').count();
  }

  async selectFirstFlight() {
    await this.page.locator('input[type="submit"]').first().click();
  }

  async getFlightPrices(): Promise<number[]> {
    const cells = await this.page.locator('table tbody tr td:nth-child(4)').allTextContents();
    return cells.map(c => parseFloat(c.replace('$', '').trim())).filter(n => !isNaN(n));
  }

  async assertRouteDisplayed(from: string, to: string) {
    const bodyText = await this.page.locator('body').textContent();
    expect(bodyText).toContain(from);
    expect(bodyText).toContain(to);
  }
}
