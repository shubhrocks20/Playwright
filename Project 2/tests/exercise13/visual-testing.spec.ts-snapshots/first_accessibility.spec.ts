import test, { expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.only('General accessibility checks', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    const accessbilityScanResults = await new AxeBuilder({page}).analyze();

    console.log("Accessibility Scan Results: ", accessbilityScanResults.violations);

    expect(accessbilityScanResults.violations.length, 'Accessibility voilation found').toBe(0);
})