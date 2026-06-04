import type { Page } from '@playwright/test';
import { BasePage } from './basePage.js';

export class ProductPage extends BasePage {
  private sizeOption: string;
  private addToCartButton: string;

  constructor(page: Page) {
    super(page);
    this.sizeOption = '[data-test-id^="pdp-size-option-button"]';
    this.addToCartButton = '[data-test-id="pdp:add-to-cart-button"]';
  }

  async selectSize(size: string = '7'): Promise<void> {
    const sizeLocator = `[data-test-id="pdp-size-option-button-${size}"]`;
    const button = this.page.locator(sizeLocator);
    await button.scrollIntoViewIfNeeded();
    await button.click();
    await this.page.waitForTimeout(500);
  }

  async addToCart(): Promise<void> {
    const button = this.page.locator(this.addToCartButton);
    await button.scrollIntoViewIfNeeded();
    await button.click();
    await this.page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
    await this.page.waitForTimeout(2000);
  }
}
