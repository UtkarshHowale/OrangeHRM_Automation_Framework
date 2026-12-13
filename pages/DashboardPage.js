import { BasePage } from "../Utils/BasePage";
import { PIMPage } from "./PIMPage";

export class DashboardPage extends BasePage {

    constructor(page) {
        super(page);

        // Dashboard page locators
        this.DASHBOARD_TEXT_LOCATOR = page.getByText('Dashboard').first();

        // Dashboard left panel locators
        this.PIM_MODULE_LOCATOR = page.getByText('PIM');
    }

    async openPIMPage(){
        await this.clickOn(this.PIM_MODULE_LOCATOR);
        return new PIMPage(this.page)
    }

}