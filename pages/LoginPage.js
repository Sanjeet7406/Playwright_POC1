const { expect } = require('@playwright/test');
const loginLocators = require('../locators/loginLocators');

class LoginPage {

    constructor(page) {
        this.page = page;
    }

    async login(userEmail, userPassword) {

        await this.page.getByText(loginLocators.loginSignupLinkText).click();

        await this.page.locator(loginLocators.emailInput).fill(userEmail);

        await this.page.locator(loginLocators.passwordInput).fill(userPassword);

        await this.page.locator(loginLocators.loginButton).click();
    }

    async verifyLoginSuccess() {

        await expect(this.page.getByText(loginLocators.loggedInText)).toBeVisible();
    }
}

module.exports = LoginPage;