import { test as base, expect } from '../Fixtures/LoginFixture';
import { faker } from '@faker-js/faker';

export const test = base.extend({

    addEmployeeFixture: async ({ dashboardPageFixture }, use) => {

        const pimPage = await dashboardPageFixture.openPIMPage();

        const firstName = faker.person.firstName();
        const middleName = faker.person.middleName();
        const lastName = faker.person.lastName();
        const employeeID = faker.string.numeric(4);

        await pimPage.addEmployee(firstName, middleName, lastName, employeeID);

        await use({ pimPage });
    }
})

export { expect };