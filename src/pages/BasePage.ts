// src/pages/BasePage.ts
import { Page } from '@playwright/test';

export default class BasePage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  async goto(path = '/') {
    await this.page.goto(`https://www.saucedemo.com${path}`);
  }
}
