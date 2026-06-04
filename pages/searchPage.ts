import type { Page } from '@playwright/test';
import { BasePage } from './basePage.js';

export class SearchPage extends BasePage {
  private searchBox: string;
  private firstProduct: string;

  constructor(page: Page) {
    super(page);
    this.searchBox = '[data-test-id="search-input-desktop:container"]';
    this.firstProduct = 'a[href^="/p/"]';
  }

  async searchProduct(keyword: string): Promise<void> {
    await this.page.locator(this.searchBox).click();
    await this.page.locator(this.searchBox).fill(keyword);
    await this.page.keyboard.press('Enter');
  }

  async clickFirstProduct(): Promise<void> {
    await this.page.locator(this.firstProduct).first().click();
  }
}
