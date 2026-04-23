const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test.describe('Tagmap Exim Contact & Links', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test('should display working email and whatsapp links', async ({ page }) => {
    await homePage.clickContact();
    
    // Verify email link format
    await expect(homePage.emailLink).toHaveAttribute('href', /^mailto:.+/);
    
    // Verify WhatsApp link format
    await expect(homePage.whatsappLink).toHaveAttribute('href', /^https:\/\/wa.me\/.+/);
  });
});
