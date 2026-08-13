const { test, expect } = require('@playwright/test');
const BASE_URL = 'https://the-internet.herokuapp.com';

test.describe('Login page', () => {
  test('shows an error for invalid credentials', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('#username', 'wrong_user');
    await page.fill('#password', 'wrong_password');
    await page.click('button[type="submit"]');
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');
  });

  test('logs in successfully with valid credentials', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');
    await page.click('button[type="submit"]');
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    await expect(page).toHaveURL(`${BASE_URL}/secure`);
  });

  test('logs out and returns to the login page', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');
    await page.click('button[type="submit"]');
    await page.click('a.button.secondary');
    await expect(page).toHaveURL(`${BASE_URL}/login`);
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
  });
});
