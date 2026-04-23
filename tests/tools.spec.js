const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { ToolsPage } = require('../pages/ToolsPage');

test.describe('Tagmap Exim Business Tools', () => {
  let homePage;
  let toolsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    toolsPage = new ToolsPage(page);
    await homePage.navigate();
  });

  test('should navigate to tools section and verify headers are visible', async ({ page }) => {
    await homePage.clickTools();
    await toolsPage.verifyToolsAreVisible();
  });

  test('should prompt users to sign in for full tool access', async ({ page }) => {
    await homePage.clickTools();
    await expect(toolsPage.signInPrompt).toBeVisible();
  });
});
