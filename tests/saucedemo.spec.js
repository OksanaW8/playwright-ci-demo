// @ts-check
const { test, expect } = require('@playwright/test');

const URL = 'https://www.saucedemo.com/';
// Public demo password; in CI it comes from the SAUCE_PASSWORD secret
const PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';

async function login(page, username, password = PASSWORD) {
  await page.goto(URL);
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test('@smoke standard user can log in', async ({ page }) => {
  await login(page, 'standard_user');
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();
});

test('wrong password shows an error', async ({ page }) => {
  await login(page, 'standard_user', 'wrong_password');
  await expect(page.getByText(/Username and password do not match/)).toBeVisible();
});

test('locked out user cannot log in', async ({ page }) => {
  await login(page, 'locked_out_user');
  await expect(page.getByText(/this user has been locked out/)).toBeVisible();
});

test('user can add an item to the cart', async ({ page }) => {
  await login(page, 'standard_user');
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});