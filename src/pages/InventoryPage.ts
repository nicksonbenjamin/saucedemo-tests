// src/pages/InventoryPage.ts
import { Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class InventoryPage extends BasePage {
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  constructor(page: Page) {
    super(page);
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }
  async addFirstItemToCart() {
    await this.page.locator('.inventory_item').first().locator('button').click();
  }
}