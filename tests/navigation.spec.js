const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test.describe('Tagmap Exim Navigation & UI', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test('should load the homepage and display correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Tagmap Exim/);
  });

  test('hero section should display the main value proposition', async ({ page }) => {
    await expect(page.locator('text=Premium organic and specialty products').first()).toBeVisible();
  });

  test('smooth scrolling navigation should work', async ({ page }) => {
    await homePage.clickProducts();
    await expect(page.locator('#products, text=Our Products').first()).toBeVisible();
    
    await homePage.clickTools();
    await expect(page.locator('#tools, text=Business Tools').first()).toBeVisible();
  });
});
