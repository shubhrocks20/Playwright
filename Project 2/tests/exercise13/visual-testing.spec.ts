import test, { expect } from "@playwright/test";

test.describe("Visual Testing", () => {
  test("Plain Screenshot capture of login page", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");

    await expect(page).toHaveScreenshot();
    console.log("Baseline screenshot captured successfully.");
  });

  // Full Page screenshot test
  test("Full page Screenshot capture of login page", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");

    await expect(page).toHaveScreenshot({fullPage: true});
    // console.log("Baseline screenshot captured successfully.");
  });

  // Visual check of a specific element
  test('Visual check of login button', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login')

    const loginButton = page.getByRole('button', {name: 'Login'});

    await expect(loginButton).toHaveScreenshot("login-button-screenshot.png");
  })

  // masking sensitive information
   test('Masking check of login button', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login')

    

     await expect(page).toHaveScreenshot("login-info-masked.png", {
        
        mask: [
            page.locator('#username'),
            page.locator('#password')
        ],
        fullPage: true

    });
  })

});
