import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async selectFromCity(city: string) {
    await this.page.selectOption('select[name="fromPort"]', { label: city });
  }

  async selectToCity(city: string) {
    await this.page.selectOption('select[name="toPort"]', { label: city });
  }

  async clickFindFlights() {
    await this.page.click('input[type="submit"]');
  }

  async searchFlight(from: string, to: string) {
    await this.selectFromCity(from);
    await this.selectToCity(to);
    await this.clickFindFlights();
  }

  async assertPageLoaded() {
    await expect(this.page).toHaveTitle(/BlazeDemo/);
    await expect(this.page.locator('select[name="fromPort"]')).toBeVisible();
    await expect(this.page.locator('select[name="toPort"]')).toBeVisible();
  }

  async getFromCityOptions(): Promise<string[]> {
    return this.page.locator('select[name="fromPort"] option').allTextContents();
  }

  async getToCityOptions(): Promise<string[]> {
    return this.page.locator('select[name="toPort"] option').allTextContents();
  }
}
