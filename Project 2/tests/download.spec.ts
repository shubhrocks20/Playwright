import test from "@playwright/test";

test('walkthrough to download', async({page}) => {
    await page.goto("https://www.testmuai.com/selenium-playground/generate-file-to-download-demo/");
    await page.waitForTimeout(5000)
    await page.fill('#textbox', "Hi")

    await page.getByRole('button', {name: 'Generate '}).click()
    const downloadFile =  page.waitForEvent('download')

    const download = await downloadFile

  

    await page.click('#link-to-download')

    download.saveAs(download.suggestedFilename())



})