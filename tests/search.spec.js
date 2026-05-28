const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test('Verify TCS symbol page loads successfully', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToWebsite();

    await expect(page).toHaveURL(/TCS/);

    await expect(page.locator('body')).toContainText('TCS');
});