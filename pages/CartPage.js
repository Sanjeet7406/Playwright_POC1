const { expect } = require('@playwright/test');
const cartLocators = require('../locators/cartLocators');

class CartPage {

    constructor(page) {
        this.page = page;
    }

    async verifyProductsInCart(productNames) {

        const cartTable = this.page.locator(cartLocators.cartTable);

        for (const productName of productNames) {

            await expect(cartTable).toContainText(productName);
        }
    }

    async proceedToCheckout() {

        await this.page.getByText(cartLocators.proceedToCheckoutText).click();
    }
}

module.exports = CartPage;