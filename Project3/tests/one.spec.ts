import test, { expect } from "@playwright/test";

test('just testing', async({page}) => {
    await page.goto('https://google.com')

    await expect(page).toHaveTitle(/Google/)

})