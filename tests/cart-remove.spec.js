// @ts-check
const { test, expect } = require('@playwright/test');

const URL = 'https://www.saucedemo.com/';

test('remove item from cart leaves cart empty', async ({ page }) => {
  const password = process.env.SAUCE_PASSWORD;
  if (!password) {
    throw new Error('SAUCE_PASSWORD environment variable is not set');
  }

  await page.goto(URL);
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);

  const catalogItem = page.locator('[data-test="inventory-item"]').first();
  await catalogItem.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart\.html/);

  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Remove' }).click();

  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
});
