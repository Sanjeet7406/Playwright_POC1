# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\checkout.spec.js >> @smoke End to End Checkout Flow
- Location: tests\ui\checkout.spec.js:16:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('View Cart')
    - locator resolved to <u>View Cart</u>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 500ms
    49 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <iframe vspace="0" hspace="0" width="393" height="328" tabindex="0" id="aswift_18" scrolling="no" frameborder="0" marginwidth="0" name="aswift_18" marginheight="0" title="Advertisement" allowtransparency="true" aria-label="Advertisement" data-google-container-id="a!j" allow="attribution-reporting; run-ad-auction" data-google-query-id="CMSIlcjU6pUDFYiRSwUdYmElUQ" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation" src…></iframe> from <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms
    9 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe vspace="0" hspace="0" width="393" height="328" tabindex="0" id="aswift_18" scrolling="no" frameborder="0" marginwidth="0" name="aswift_18" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!j" allow="attribution-reporting; run-ad-auction" data-google-query-id="CMSIlcjU6pUDFYiRSwUdYmElUQ" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigati…></iframe> from <ins data-ad-status="filled" data-anchor-shown="true" data-adsbygoogle-status="done" data-anchor-status="displayed" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms

```

# Test source

```ts
  1  | const productsLocators = require('../locators/productsLocators');
  2  | 
  3  | class ProductsPage {
  4  | 
  5  |     constructor(page) {
  6  |         this.page = page;
  7  |     }
  8  | 
  9  |     async openProductsPage() {
  10 | 
  11 |         // Click Products Link
  12 | 
  13 |         await this.page.getByText(productsLocators.productsLinkText).click();
  14 |     }
  15 | 
  16 |     async addProductToCart(productName, actionAfterAdd) {
  17 | 
  18 |         //Filter Product
  19 | 
  20 |         const product = this.page.locator(productsLocators.productCard)
  21 |             .filter({ hasText: productName })
  22 |             .first();
  23 |         // Scroll Product Into View
  24 |         await product.scrollIntoViewIfNeeded();
  25 | 
  26 |         //Hover Over Product
  27 | 
  28 |         await product.hover();
  29 | 
  30 |         //Click Add To Cart
  31 | 
  32 |         await product.locator(productsLocators.addToCartButton).last().click();
  33 | 
  34 |         if (actionAfterAdd === 'continue') {
  35 | 
  36 |             await this.page.getByText(productsLocators.continueShoppingText).click();
  37 |         }
  38 | 
  39 |         if (actionAfterAdd === 'cart') {
  40 | 
> 41 |             await this.page.getByText(productsLocators.viewCartText).click();
     |                                                                      ^ Error: locator.click: Target page, context or browser has been closed
  42 |         }
  43 |     }
  44 | }
  45 | 
  46 | module.exports = ProductsPage;
```