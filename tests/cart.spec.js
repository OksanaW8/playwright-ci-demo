// @ts-check
const { test, expect } = require('@playwright/test');

const URL = 'https://www.saucedemo.com/';

test('first item in cart matches catalog name, quantity, and price', async ({ page }) => {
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
  const catalogName = await catalogItem.locator('[data-test="inventory-item-name"]').innerText();
  const catalogPrice = await catalogItem.locator('[data-test="inventory-item-price"]').innerText();

  await catalogItem.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart\.html/);

  const cartItem = page.locator('[data-test="inventory-item"]').first();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
  await expect(cartItem.locator('[data-test="inventory-item-name"]')).toHaveText(catalogName);
  await expect(cartItem.locator('[data-test="item-quantity"]')).toHaveText('1');
  await expect(cartItem.locator('[data-test="inventory-item-price"]')).toHaveText(catalogPrice);
});
