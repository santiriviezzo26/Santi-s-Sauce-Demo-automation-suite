import { test, expect } from '@playwright/test';

let wrongUser = 'error_user';
let wrongPass = 'error_pass';
let correctUser = 'standard_user';
let correctPass = 'secret_sauce';

test('title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);
});

test('error user & password', async ({ page }) => {
  await test.step('title', async () => {
    await page.goto('https://www.saucedemo.com/');
  });

  await test.step('Enter userName', async () => {
    await page.getByPlaceholder('Username').fill(wrongUser);
  });

  await test.step('Enter Password', async () => {
    await page.getByPlaceholder('Password').fill(wrongPass);
  });

  await test.step('click submit', async () => {
    await page.locator('#login-button').click();
  });

  await test.step('Verify error message is displayed', async () => {
    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username and password do not match');
  });
});

test('correct user & password', async ({ page }) => {
  await test.step('title', async () => {
    await page.goto('https://www.saucedemo.com/');
  });

  await test.step('Enter userName', async () => {
    await page.getByPlaceholder('Username').fill(correctUser);
  });

  await test.step('Enter Password', async () => {
    await page.getByPlaceholder('Password').fill(correctPass);
  });

  await test.step('click submit', async () => {
    await page.locator('#login-button').click();
  });

  await test.step('Verify redirect to landing page', async () => {
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });
});