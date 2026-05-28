const { test, expect } = require('@playwright/test');

test('Verify chart section is visible', async ({ page }) => {

    await page.goto('https://in.tradingview.com/symbols/TCS/');

    const chart = page.locator('canvas').first();

    await expect(chart).toBeVisible();
});