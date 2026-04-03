import test from "@playwright/test";
import * as fs from 'fs'
test.describe.only('Intercept requrest with Playwright', () => {
    // 1. Mock a successful API response to GET a user with a local json file
    test('GET user - mock with local file', async({page}) => {

        const mockedData = JSON.parse(fs.readFileSync('test-data/user_2_mocked.json', 'utf-8'))

        await page.route('**/todos/2', async route => {
            const json = await route.fetch();
            const data = await json.json();

            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify(mockedData)
            })
        })

        await page.goto('https://jsonplaceholder.typicode.com/todos/2')
    })

    // 2. Simulate a 404 error user is not found!
    test('GET user - simulate 404 error', async({page}) => {
        // Intercept the request and respond with a 404 error

        await page.route('**/todos/2', async(route)=>{
            await route.fulfill({
                status: 404,
                contentType: 'application/json',
                body: JSON.stringify({error: 'USER NOT FOUND!'})
            })
        })
        await page.goto('https://jsonplaceholder.typicode.com/todos/2')

    })

    // 3. Block image request to speed up page locad, styles and fonts
    test('Block all images, style and font', async({page}) => {
        await page.route('**/*', route => {
            const resourceType = route.request().resourceType();

            if(["image", 'stylesheet', 'font'].includes(resourceType)){
                console.log('Block resource: ', route.request().url());
                route.abort();
            }
            else{
                route.continue();
            }
        })

        await page.goto('https://jsonplaceholder.typicode.com/')
    })

})