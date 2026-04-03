// Import playwright module
import {test, expect} from '@playwright/test'
// Write a test
test('MY First Playwright Typescript Test', async({page})=>{
// Go to URL
    await page.goto("https://google.com")
// Search with keywords
    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by tester talk');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');




// Click on the playlist
    await page.getByRole('link', {name: 'Playwright by Testers Talk Youtube'}).first().click()
// Validate web page title

    await expect(page).toHaveTitle('Playwright by Testers Talk');
}

);