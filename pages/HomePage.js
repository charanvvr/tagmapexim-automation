class HomePage {
  constructor(page) {
    this.page = page;
    
    // Navigation Links
    this.aboutLink = page.locator('a[href="#about"]').first();
    this.productsLink = page.locator('a[href="#products"]').first();
    this.toolsLink = page.locator('a[href="#tools"]').first();
    this.contactLink = page.locator('a[href="#contact"]').first();
    
    // Hero Section
    this.heroQuoteBtn = page.locator('text=Request Corporate Quote');
    this.heroCatalogBtn = page.locator('text=Explore Catalog');
    
    // Contact Info
    this.emailLink = page.locator('a[href^="mailto:"]');
    this.whatsappLink = page.locator('a[href^="https://wa.me/"]');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async clickAbout() {
    await this.aboutLink.click();
  }

  async clickProducts() {
    await this.productsLink.click();
  }

  async clickTools() {
    await this.toolsLink.click();
  }

  async clickContact() {
    await this.contactLink.click();
  }
}

module.exports = { HomePage };
