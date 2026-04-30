import { Page, expect } from '@playwright/test';

export class ConfirmationPage {
  constructor(private page: Page) {}

  async assertBookingConfirmed() {
    await expect(this.page).toHaveTitle(/BlazeDemo/);
    const heading = this.page.locator('h1');
    await expect(heading).toContainText('Thank you');
  }

  async getConfirmationId(): Promise<string> {
    const idText = await this.page.locator('table tbody tr:nth-child(1) td:nth-child(2)').textContent();
    return (idText || '').trim();
  }

  async getTotalPrice(): Promise<number> {
    const rows = await this.page.locator('table tbody tr').count();
    for (let i = 0; i < rows; i++) {
      const label = await this.page.locator(`table tbody tr:nth-child(${i + 1}) td:nth-child(1)`).textContent();
      if (label?.toLowerCase().includes('amount')) {
        const value = await this.page.locator(`table tbody tr:nth-child(${i + 1}) td:nth-child(2)`).textContent();
        return parseFloat((value || '0').replace('$', '').trim());
      }
    }
    return 0;
  }
}
