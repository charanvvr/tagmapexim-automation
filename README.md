# Tagmap Exim - Test Automation Framework

An end-to-end (E2E) web automation framework built with **Playwright** and **JavaScript** for the [Tagmap Exim](https://tagmapexim.com) international trade platform.

## Architecture
- **Tooling**: Playwright, Node.js
- **Design Pattern**: Page Object Model (POM)
- **Reporting**: Playwright HTML Reporter

## Test Coverage
This framework includes test suites validating core functionalities:
- **Navigation (`navigation.spec.js`)**: Validates smooth scrolling, hero sections, and title.
- **Business Tools (`tools.spec.js`)**: Validates the presence of Export Cost Estimator, Profit Margin Calculator, and Shipping Estimator.
- **Contact & Links (`contact.spec.js`)**: Validates email, WhatsApp, and external links formats.

## How to Run
1. Install dependencies: `npm install`
2. Install Playwright browsers: `npx playwright install`
3. Run all tests: `npx playwright test`
4. View HTML report: `npx playwright show-report`
