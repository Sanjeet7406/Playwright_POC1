const { expect } = require('@playwright/test');
const checkoutLocators = require('../locators/checkoutLocators');

class CheckoutPage {

    constructor(page) {
        this.page = page;
    }

    async verifyAddress() {

        await expect(
            this.page.locator(checkoutLocators.deliveryAddress)).toBeVisible();

        await expect(this.page.locator(checkoutLocators.invoiceAddress)).toBeVisible();
    }

    async enterComment(comment) {

        await this.page.locator(checkoutLocators.commentBox).fill(comment);
    }

    async placeOrder() {

        await this.page.getByText(checkoutLocators.placeOrderText).click();
    }
}

module.exports = CheckoutPage;