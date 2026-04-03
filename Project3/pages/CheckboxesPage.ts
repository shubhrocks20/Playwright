import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckboxesPage extends BasePage {
    protected readonly firstBox : Locator;
    protected readonly secondBox: Locator;
    protected readonly form : Locator;

    constructor(page) {
        super(page)

        this.firstBox = this.page.getByRole('checkbox', {name: 'checkbox 1'});
        this.secondBox = this.page.getByRole('checkbox', {name: 'checkbox 2'});
        this.form = this.page.locator('#checkboxes')
    }
    
}