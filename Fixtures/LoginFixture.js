import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EnvUtility } from '../Utils/EnvUtility';

export const test = base.extend({

    dashboardPageFixture: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await page.goto(EnvUtility.getURL());

        const dashboardPage = await loginPage.loginToApplication(EnvUtility.getUsername(), EnvUtility.getPassword());

        await use(dashboardPage);
    }
})

export { expect };