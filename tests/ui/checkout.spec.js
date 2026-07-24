// Import Fixture
const { test, expect } = require('../fixtures/baseTest');

//  Import JSON Data
const checkoutData = require('../../test-data/checkoutData.json');

// Import Framework Config
const testConfig = require('../../config/testConfig');

// Loop Through Test Data

for (const data of checkoutData) {

    // Create Test

    test(`${data.tag} ${data.testName}`, async ({
        page,
        loginPage,
        productsPage,  //Fixture Objects
        cartPage,
        checkoutPage,
        paymentPage
    }) => {

        // Get Email

        const userEmail = data.email === 'env'? process.env.USER_EMAIL: data.email;

        // Get Password

        const userPassword = data.password === 'env'? process.env.USER_PASSWORD: data.password;

        // Skip Test If Missing Data

        test.skip(!userEmail || !userPassword, 'Email or password is missing in .env.qa file');

        // Open Website

        await page.goto('/');
       //  Login
        await loginPage.login(userEmail, userPassword);

        // Verify Login

        await loginPage.verifyLoginSuccess();

        // Open Products Page

        await productsPage.openProductsPage();

        // Add Products

        for (const product of data.products) {

            await productsPage.addProductToCart(product.name,product.actionAfterAdd);
        }

        //Create product Name   Array

        const productNames = data.products.map(product => product.name);

        //Verify products in cart

        await cartPage.verifyProductsInCart(productNames);

       // Proceed to checkout
        await cartPage.proceedToCheckout();

        // Verify Address

        await checkoutPage.verifyAddress();

        // Enter Comment

        await checkoutPage.enterComment(data.comment);

        // Place Order

        await checkoutPage.placeOrder();
       
        // Enter Card Details

        await paymentPage.enterPaymentDetails(testConfig.cardDetails);

        // Confirm Order

        await paymentPage.confirmOrder();
       
        // Download Invoice
        const download = await paymentPage.downloadInvoice(testConfig.downloadPath);
       
        // Verify Download
        expect(await download.path()).not.toBeNull();

        // Click continue

        await paymentPage.clickContinue();
    });
}