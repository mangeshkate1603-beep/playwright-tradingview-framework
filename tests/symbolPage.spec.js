const { test, expect } = require('@playwright/test');

test('Verify TCS symbol page loads', async ({ page }) => {

    await page.goto('https://in.tradingview.com/symbols/TCS/');

    await expect(page).toHaveURL(/TCS/);

    await expect(page.locator('body')).toContainText('TCS');
});