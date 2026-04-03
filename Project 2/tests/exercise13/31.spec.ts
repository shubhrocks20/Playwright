import test, { expect } from "@playwright/test";

test.describe("Orange HRM PIM Module", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
      { waitUntil: "load" },
    );

    await page.getByPlaceholder("Username").fill("Admin");

    await page.getByPlaceholder("Password").fill("admin123");

    await page.getByRole("button", { name: "Login" }).click();
  });
  test("Login with Assertions", async ({ page }) => {
    await expect(page).toHaveURL(/dashboard/);
  });

  test("Navigate to PIM Module", async ({ page }) => {
    await page.getByRole("link", { name: "PIM" }).click();

    await page.waitForLoadState("networkidle");

    await page
      .getByRole("textbox", { name: "Type for hints..." })
      .first()
      .fill("Rebecca");
    await page.getByRole("option", { name: "Rebecca Harmony" }).click();
    await page.getByText("-- Select --").first().click();
    await page.getByRole("option", { name: "Full-Time Contract" }).click();
    await page
      .locator(
        "div:nth-child(6) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon",
      )
      .click();
    await page.getByText("QA Engineer").click();

    await page
      .locator(
        "div:nth-child(7) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon",
      )
      .click();
    await page.getByText("Quality Assurance").click();
    await page.getByRole("button", { name: "Search" }).click();


    await page.mouse.wheel(0, 500);  


    await expect(page.getByRole("cell", { name: "Rebecca" })).toBeVisible();

    await page.getByRole("button").filter({ hasText: /^$/ }).nth(3).click();

    await page.waitForLoadState("networkidle");

    await expect(page).toHaveURL(/viewPersonalDetails/);

    await page.close();
  });
});
