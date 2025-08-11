// tests/checkout.spec.ts
import { test, expect } from '@playwright/test';
import LoginPage from '../src/pages/LoginPage';
import InventoryPage from '../src/pages/InventoryPage';
import CartPage from '../src/pages/CartPage';
import CheckoutPage from '../src/pages/CheckoutPage';

test('purchase flow: add to cart and checkout', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto('/');
  await login.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory.html/);

  await inventory.addFirstItemToCart();
  await expect(inventory.cartBadge).toBeVisible();

  await page.click('.shopping_cart_link');
  await cart.proceedToCheckout();

  await checkout.fillCustomerInfo('Nick', 'Test', '12345');
  await checkout.finishCheckout();

  await expect(page.locator('.complete-header')).toHaveText('THANK YOU FOR YOUR ORDER');
});