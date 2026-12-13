import { page } from '@playwright/test';

export class BasePage {

    constructor(page) {
        this.page = page;
    }

    async enterInput(locator, inputValue) {
        await locator.fill(inputValue);
    }

    async clickOn(locator) {
        await locator.click();
    }

    async getText(locator) {
        return await locator.innertextContent();
    }

    async getInnerTextAlso(locator) {
        return await locator.textContent();
    }

    async chooseRadioButtonValue(locator){
        await locator.check();
    }

    async selectValueFromSelectDropdown(locator, value){
        await locator.selectOption(value);
    }
}