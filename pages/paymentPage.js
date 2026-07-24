const { expect } = require('@playwright/test');
const paymentLocators = require('../locators/paymentLocators');

class PaymentPage {

    constructor(page) {
        this.page = page;
    }

    async enterPaymentDetails(cardDetails) {

        await this.page.locator(paymentLocators.nameOnCard).fill(cardDetails.nameOnCard);

        await this.page.locator(paymentLocators.cardNumber).fill(cardDetails.cardNumber);

        await this.page.locator(paymentLocators.cvc).fill(cardDetails.cvc);

        await this.page.locator(paymentLocators.expiryMonth).fill(cardDetails.expiryMonth);

        await this.page.locator(paymentLocators.expiryYear).fill(cardDetails.expiryYear);
    }

    async confirmOrder() {

        await this.page.locator(paymentLocators.payButton).click();

        await expect(
            this.page.getByText(paymentLocators.successMessage)
        ).toBeVisible();
    }

    async downloadInvoice(downloadPath) {

        const downloadPromise = this.page.waitForEvent('download');

        await this.page.getByText(paymentLocators.downloadInvoiceText).click();

        const download = await downloadPromise;

        await download.saveAs(downloadPath);

        return download;
    }

    async clickContinue() {

        await this.page.getByText(paymentLocators.continueText).click();
    }
}

module.exports = PaymentPage;