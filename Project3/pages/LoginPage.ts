import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";

export class LoginPage extends BasePage {
    async openLoginPage(){
        await this.gotoUrl('/login');
    }

    async userLogin(username: string, password: string){
        await this.basePageFill(this.page.getByLabel('Username'), username);

        await this.basePageFill('#password', password);

        await this.basePageClick('xpath=//button[contains(.,"Login")]')
    }

    async assertFailedUsername(){
        await this.basePageExpectVisible(this.page.locator('#flash'));
        await expect(this.page.locator('#flash')).toContainText('Your username is invalid!');
    }
}