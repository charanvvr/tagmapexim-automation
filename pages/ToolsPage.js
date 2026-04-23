class ToolsPage {
  constructor(page) {
    this.page = page;
    
    // Tools Section Headers
    this.toolsSection = page.locator('#tools');
    this.costEstimatorHeader = page.locator('text=Export Cost Estimator');
    this.profitCalculatorHeader = page.locator('text=Profit Margin Calculator');
    this.shippingEstimatorHeader = page.locator('text=Shipping Time Estimator');
    
    // Auth requirements
    this.signInPrompt = page.locator('text=Sign in to access Business Tools');
  }

  async verifyToolsAreVisible() {
    await this.costEstimatorHeader.waitFor({ state: 'visible' });
    await this.profitCalculatorHeader.waitFor({ state: 'visible' });
    await this.shippingEstimatorHeader.waitFor({ state: 'visible' });
  }
}

module.exports = { ToolsPage };
