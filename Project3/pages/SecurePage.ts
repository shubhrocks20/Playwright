import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";


export class SecurePage extends BasePage{
    async alertSuccess() {
        const banner = this.page.locator('#flash');

        await this.basePageExpectVisible(banner);

        await expect(banner).toContainText('You leed into a secure area!');
    }

    async logout(){
        await this.page.getByRole('link', {name: 'Logout'}).click();

        await this.page.waitForURL('/login')
    }
}