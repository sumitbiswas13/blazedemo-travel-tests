import { Page, expect } from '@playwright/test';

export class BookingPage {
  constructor(private page: Page) {}

  async assertPageLoaded() {
    await expect(this.page).toHaveTitle(/BlazeDemo/);
    await expect(this.page.locator('form')).toBeVisible();
  }

  async fillPassengerDetails(passenger: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    cardType: string;
    cardNumber: string;
    cardMonth: string;
    cardYear: string;
    nameOnCard: string;
  }) {
    await this.page.fill('input[id="inputName"]', passenger.firstName);
    await this.page.fill('input[id="address"]', passenger.address);
    await this.page.fill('input[id="city"]', passenger.city);
    await this.page.fill('input[id="state"]', passenger.state);
    await this.page.fill('input[id="zipCode"]', passenger.zipCode);
    await this.page.selectOption('select[id="cardType"]', { label: passenger.cardType });
    await this.page.fill('input[id="creditCardNumber"]', passenger.cardNumber);
    await this.page.fill('input[id="creditCardMonth"]', passenger.cardMonth);
    await this.page.fill('input[id="creditCardYear"]', passenger.cardYear);
    await this.page.fill('input[id="nameOnCard"]', passenger.nameOnCard);
  }

  async submitBooking() {
    await this.page.click('input[type="submit"]');
  }

  async getPriceFromPage(): Promise<number> {
    const priceText = await this.page.locator('table tbody tr td:nth-child(2)').first().textContent();
    return parseFloat((priceText || '0').replace('$', '').trim());
  }
}
