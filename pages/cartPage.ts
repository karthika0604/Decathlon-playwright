import type { Page } from '@playwright/test';
import { BasePage } from './basePage.js';

export class CartPage extends BasePage {
  private cartIcon: string;

  constructor(page: Page) {
    super(page);
    this.cartIcon = '[data-test-id="header-desktop:cart-link"]';
  }

  async openCart(): Promise<void> {
    await this.page.locator(this.cartIcon).click();
  }
}
