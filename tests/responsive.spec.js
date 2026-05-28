const { test, expect, devices } = require('@playwright/test');

test.use({
    viewport: { width: 390, height: 844 }
});

test('Verify mobile responsive layout', async ({ page }) => {

    await page.goto('https://in.tradingview.com/');

    await expect(page.locator('body')).toBeVisible();
});