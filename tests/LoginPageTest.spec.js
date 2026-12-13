import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { invalidLoginData } from '../testData/LoginData';
import { EnvUtility } from '../Utils/EnvUtility';

test.describe('Verify Login Functionality', () => {

    let loginPage;

    test.beforeEach('Setup', async ({ page }) => {
        loginPage = new LoginPage(page);
        await page.goto(EnvUtility.getURL());
    })

    test('Verify that the user is able to log in successfully using valid credentials.',
        { tag: ['@smoke'], annotation: { type: 'Author', description: 'Utkarsh Howale' } }, async () => {
            const dashboardPage = await loginPage.loginToApplication(EnvUtility.getUsername(), EnvUtility.getPassword());
            await expect(dashboardPage.DASHBOARD_TEXT_LOCATOR).toBeVisible();
        })


    for (const login of invalidLoginData) {
        test(`Verify that the user is unable to log in using invalid credentials and an appropriate error message is displayed. - ${login.username}`,
            { tag: ['@regression'], annotation: { type: 'Author', description: 'Utkarsh Howale' } }, async () => {
                await loginPage.loginToApplication(login.username, login.password);
                await expect(loginPage.ERROR_MESSAGE_LOCATOR).toHaveText(login.errorMessage);
            })
    }

})
