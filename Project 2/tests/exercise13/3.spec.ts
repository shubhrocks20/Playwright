/*
Exercise 13/3: https://www.saucedemo.com/v1/
Launch URL
Login with default username and password provided
Click on add to cart button of "Sauce Labs Bike Light" using filter concept
*/

import test, { expect } from "@playwright/test";

test('login process', async ({page}) => {
    await page.goto("https://www.saucedemo.com/v1/")

    await page.getByPlaceholder('Username').fill("standard_user");

    await page.getByPlaceholder('Password').fill("secret_sauce");

    await page.getByRole('button', {name: 'Login'}).click();

    await page.locator('#add-to-cart-sauce-labs-bike-light').click();

    await expect(page.locator('#remove-sauce-labs-bike-light')).toHaveText('Remove')

    await expect(page.locator('.shopping_cart_link')).toHaveText('1');

})