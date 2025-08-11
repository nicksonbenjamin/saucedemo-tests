// tests/login.spec.ts
import { test, expect } from '@playwright/test';
import LoginPage from '../src/pages/LoginPage';

test.describe('Login flows', () => {
  test('valid credentials should log in', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto('/');
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('invalid credentials shows error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto('/');
    await login.login('bad_user', 'bad_pass');
    await expect(login.errorMsg).toBeVisible();
  });
});