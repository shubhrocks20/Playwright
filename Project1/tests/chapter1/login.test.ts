import { test, expect } from '@playwright/test';

const users = [
  { username: 'standard_user', password: 'secret_sauce', shouldLogin: true },
  { username: 'locked_out_user', password: 'secret_sauce', shouldLogin: false },
  { username: 'problem_user', password: 'secret_sauce', shouldLogin: true },
  { username: 'performance_glitch_user', password: 'secret_sauce', shouldLogin: true },
];
                                                 
test.describe('SauceDemo login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  for (const u of users) {
    test(`login as ${u.username}`, async ({ page }) => {
      await page.locator('#user-name').fill(u.username);
      await page.locator('#password').fill(u.password);
      await page.locator('[data-test="login-button"]').click();

      if (u.shouldLogin) {
        await expect(page.locator('.title')).toHaveText('Products');
        await page.getByRole('button', { name: /open menu/i }).click();
        await page.getByRole('link', { name: /logout/i }).click();
        await expect(page.locator('[data-test="login-button"]')).toBeVisible();
      } else {
        await expect(page.locator('[data-test="error"]')).toBeVisible();
      }
    });
  }
});
