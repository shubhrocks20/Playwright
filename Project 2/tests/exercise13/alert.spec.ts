import test, { expect } from "@playwright/test";

test('confirm alert', async ({page}) => {

    page.on('dialog', async (dialog) => {
        console.log("Dialog type : ", dialog.type());
        console.log("Dialog Message: ", dialog.message());
        expect(dialog.type()).toBe("alert")
        dialog.accept();
        console.log("Dialog is accepted successfully!!");
    })
    await page.goto('https://demoqa.com/alerts');

    await page.locator('#alertButton').click();
})

test('Timer alert', async({page})=>{
    page.goto('https://demoqa.com/alerts')

    const dialogAlert = page.waitForEvent('dialog')

    page.locator('#timerAlertButton').click();

    const dialog = await dialogAlert;

    console.log('Dialog Type: ', dialog.type());
    console.log("Dialog Message: ", dialog.message());

    expect(dialog.type()).toBe("alert")
    dialog.accept();
})

