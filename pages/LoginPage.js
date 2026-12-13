import { BasePage } from '../Utils/BasePage';
import { DashboardPage } from './DashboardPage';

export class LoginPage extends BasePage {

    constructor(page){
        super(page);

        // Login form locators
        this.USERNAME_TEXT_BOX_LOCATOR = page.getByPlaceholder('Username');
        this.PASSWORD_TEXT_BOX_LOCATOR = page.getByPlaceholder('Password');
        this.LOGIN_BUTTON_LOCATOR = page.getByRole('button', {name: 'Login'});

        // Login error locators
        this.ERROR_MESSAGE_LOCATOR = page.getByText('Invalid credentials');
    }

    async loginToApplication(username, password){
        await this.enterInput(this.USERNAME_TEXT_BOX_LOCATOR, username);
        await this.enterInput(this.PASSWORD_TEXT_BOX_LOCATOR, password);
        await this.clickOn(this.LOGIN_BUTTON_LOCATOR);
        return new DashboardPage(this.page);
    }

}