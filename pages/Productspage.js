const productsLocators = require('../locators/productsLocators');

class ProductsPage {

    constructor(page) {
        this.page = page;
    }

    async openProductsPage() {

        // Click Products Link

        await this.page.getByText(productsLocators.productsLinkText).click();
    }

    async addProductToCart(productName, actionAfterAdd) {

        //Filter Product

        const product = this.page.locator(productsLocators.productCard)
            .filter({ hasText: productName })
            .first();
        // Scroll Product Into View
        await product.scrollIntoViewIfNeeded();

        //Hover Over Product

        await product.hover();

        //Click Add To Cart

        await product.locator(productsLocators.addToCartButton).last().click();

        if (actionAfterAdd === 'continue') {

            await this.page.getByText(productsLocators.continueShoppingText).click();
        }

        if (actionAfterAdd === 'cart') {

            await this.page.getByText(productsLocators.viewCartText).click();
        }
    }
}

module.exports = ProductsPage;