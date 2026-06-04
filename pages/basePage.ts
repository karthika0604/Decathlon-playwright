import type { Page } from '@playwright/test';

export class BasePage {
  protected page: Page;
  protected baseUrl: string;

  constructor(page: Page) {
    this.page = page;
    this.baseUrl = 'https://www.decathlon.in/';
  }

  async goto(path: string = ''): Promise<void> {
    await this.page.goto(this.baseUrl + path);
  }
}

