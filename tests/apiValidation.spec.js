const { test, expect } = require('@playwright/test');

test('Verify API response status', async ({ request }) => {

    const response = await request.get('https://in.tradingview.com/');

    expect(response.status()).toBe(200);
});