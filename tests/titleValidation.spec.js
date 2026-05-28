const { test, expect } = require('@playwright/test');

test('Verify TradingView page title', async ({ page }) => {

    await page.goto('https://in.tradingview.com/');

    await expect(page).toHaveTitle(/TradingView/);
});