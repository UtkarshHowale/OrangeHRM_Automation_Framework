import { BasePage } from "../Utils/BasePage";

export class PIMPage extends BasePage {

    constructor(page) {
        super(page);

        // Add employee form locators 
        this.ADD_BUTTON_LOCATOR = page.getByRole('button', { name: 'Add' });
        this.FIRST_NAME_LOCATOR = page.getByPlaceholder('First Name');
        this.MIDDLE_NAME_LOCATOR = page.getByPlaceholder('Middle Name')
        this.LAST_NAME_LOCATOR = page.getByPlaceholder('Last Name');
        this.EMPLOYEE_ID_LOCATOR = page.locator("//label[text()='Employee Id']/parent::div/following-sibling::div/input");
        this.SAVE_BUTTON_LOCATOR = page.getByRole('button', { name: 'Save' });

        // Update empployee from locators
        this.OTHER_ID_TEXT_FIELD_LOCATOR = page.locator('//label[text()="Other Id"]/parent::div/following-sibling::div/input');

        // Success message locators
        this.SAVED_SUCCESS_TEXT_LOCATOR = page.getByText('Successfully Saved');
        this.UPDATED_SUCCESS_TEXT_LOCATOR = page.getByText('Successfully Updated');
    }

    async addEmployee(first_name, middle_name, last_name, employee_id) {
        await this.clickOn(this.ADD_BUTTON_LOCATOR);
        await this.enterInput(this.FIRST_NAME_LOCATOR, first_name);
        await this.enterInput(this.MIDDLE_NAME_LOCATOR, middle_name);
        await this.enterInput(this.LAST_NAME_LOCATOR, last_name);
        await this.enterInput(this.EMPLOYEE_ID_LOCATOR, employee_id);
        await this.clickOn(this.SAVE_BUTTON_LOCATOR);
    }

    async updateEmployeeByAddingOtherId(otherID){
        await this.enterInput(this.OTHER_ID_TEXT_FIELD_LOCATOR, otherID);
        await this.clickOn(this.SAVE_BUTTON_LOCATOR);
    }

}