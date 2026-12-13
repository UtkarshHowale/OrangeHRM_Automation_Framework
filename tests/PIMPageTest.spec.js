import { test, expect } from '../Fixtures/AddEmployeeFixture';
import { faker } from '@faker-js/faker';

test.describe('Verify PIM Module Functionalities', () => {

    test('Verify that a new employee can be successfully added to the application.',
        { tag: ['@smoke', '@prod-sanity'], annotation: { type: 'Author', description: 'Utkarsh Howale' } }, async ({ addEmployeeFixture }) => {
            const pimPage = addEmployeeFixture.pimPage;
            await expect(pimPage.SAVED_SUCCESS_TEXT_LOCATOR).toHaveText('Successfully Saved');
        })

    test(`Verify that an existing employee's details can be updated by modifying the Other ID field.`,
        { tag: ['@regression', '@prod-sanity'], annotation: { type: 'Author', description: 'Utkarsh Howale' } }, async ({ addEmployeeFixture }) => {
            const pimPage = addEmployeeFixture.pimPage;
            const otherID = faker.string.numeric(4);
            await pimPage.updateEmployeeByAddingOtherId(otherID);
            await expect(pimPage.UPDATED_SUCCESS_TEXT_LOCATOR).toHaveText('Successfully Updated')
        })
})

