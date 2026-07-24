const { test, expect } = require('@playwright/test');

test('@smoke Verify products API using APIRequestContext', async ({ request }) => {

    const response = await request.get(`${process.env.API_BASE_URL}/api/productsList`);

    expect(response.status()).toBe(200);

    const responseBody = await response.text();

    expect(responseBody).toContain('products');
});