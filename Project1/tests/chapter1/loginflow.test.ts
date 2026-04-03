import test, { expect } from "@playwright/test";

test.describe('Login and Logout process', ()=>{
    test('Login Process', async({page})=>{
        await page.goto('https://www.saucedemo.com');

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce')
        await page.locator('#login-button').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    })

    test('Logout Process', async({page})=>{
        await page.goto('https://www.saucedemo.com');
        
    })
})