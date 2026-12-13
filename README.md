# OrangeHRM Automation Framework

A **Custom Hybrid Automation Framework** developed using Playwright and JavaScript to automate OrangeHRM application workflows. The framework follows the Page Object Model (POM) design pattern and focuses on reusability, maintainability, scalability, and efficient test execution.

It supports multiple browsers, multiple environments, reusable fixtures, dynamic test data generation, and Jenkins-based CI execution.

## Technology Stack

- **Automation Tool:** Playwright
- **Programming Language:** JavaScript (ES Modules)
- **Framework Architecture:** Custom Hybrid Automation Framework
- **Design Pattern:** Page Object Model (POM)
- **Test Data:** JavaScript Objects, Faker.js
- **Environment Configuration:** dotenv
- **CI/CD:** Jenkins (Freestyle Job)
- **Version Control:** Git, GitHub
- **Test Reporting:** Playwright HTML Reporter
- **CI Reporting:** Jenkins HTML Publisher Plugin

## Framework Highlights

### 1. Custom Hybrid Framework Architecture

- Designed and implemented a custom hybrid automation framework using Playwright and JavaScript.
- Followed a modular architecture by separating page classes, test specifications, fixtures, test data, and utility methods.
- Focused on reusable components and maintainable automation code.
- Used ES Modules for clean imports and exports across the framework.

### 2. Page Object Model (POM)

- Maintained application locators and page-specific actions in separate page classes.
- Implemented a reusable `BasePage` class for common browser interactions.
- Reduced code duplication through reusable methods.
- Kept test specifications clean, structured, and easy to understand.

### 3. Test Data Management

- Maintained static test data in separate JavaScript files using exported arrays of objects.
- Imported and reused test data across multiple test specifications.
- Integrated Faker.js for generating dynamic test data during execution.
- Kept test data separate from test logic.

### 4. Environment Configuration

- Maintained separate configuration files for STAGE and PROD environments.
- Used dotenv to load environment-specific configuration dynamically.
- Implemented an `EnvUtility` class to access application URL and login credentials.
- Enabled environment switching through the `ENV` variable.

### 5. Custom Fixtures and Utilities

- Implemented custom Playwright fixtures for reusable test setup and initialization.
- Created utility classes for common automation operations.
- Used reusable methods to improve consistency across test scenarios.

### 6. Cross-Browser Execution

Configured Playwright projects to support:

- Chromium
- Firefox
- WebKit

Tests can be executed on an individual browser or across all configured browsers.

### 7. Test Organization and Execution

Organized test scenarios using the following tags:

- `@smoke`
- `@sanity`
- `@prod-sanity`

Additional execution capabilities:

- Selective test execution using tags.
- Parallel test execution.
- Configurable retries for failed tests.
- Environment-specific test execution.
- Browser-specific test execution.

### 8. Jenkins CI/CD Integration

- Integrated the automation framework with Jenkins using a parameterized Freestyle job.
- Configured build parameters to control test execution:
  - **Environment:** STAGE / PROD
  - **Browser:** Chromium / Firefox / WebKit / All
  - **Test Suite:** Smoke / Sanity / Prod-Sanity / All
- Automated dependency installation and test execution through Windows batch commands.
- Integrated environment selection with the framework's environment configuration.
- Configured Jenkins HTML report publishing using the HTML Publisher Plugin.
- Configured Jenkins email notifications using its built-in email notification functionality.

### 9. Test Execution Reports and Debugging

- Generated interactive HTML reports using Playwright's built-in HTML Reporter.
- Configured screenshots to be captured on test failures.
- Enabled video recording for failed tests.
- Configured trace collection on the first retry to support failure investigation and debugging.
- Published execution reports through Jenkins for convenient access after builds.

## Project Structure

```text
OrangeHRM_Automation_Framework/
│
├── Fixtures/
|   └── Reusable setup's
├── Utils/
|   └── Supportive files
├── pages/
│   └── POM files
├── testData/
│   └── JavaScript test data files
├── tests/
|   └── Test files
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
├── STAGE.env
└── PROD.env
```

*Environment files contain sensitive configuration and are excluded from version control.*

## Test Execution

The framework supports execution based on the selected environment, browser, and test suite.

### Run All Tests

```bash
npx playwright test
```

### Run Tests by Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run Tests by Suite

```bash
npx playwright test --grep="@smoke"
npx playwright test --grep="@sanity"
npx playwright test --grep="@prod-sanity"
```

### Run Tests by Environment (Cross-Platform)

Install `cross-env`:

```bash
npm install --save-dev cross-env
```

**STAGE:**

```bash
npx cross-env ENV=STAGE npx playwright test
```

**PROD:**

```bash
npx cross-env ENV=PROD npx playwright test
```

**Note:** Using `cross-env`, the same environment-specific execution commands work on Windows, Linux, and macOS.

### Generate and View HTML Report

```bash
npx playwright show-report
```

## Jenkins Execution Workflow

The Jenkins Freestyle job provides a parameterized execution mechanism:

1. Select the target environment.
2. Select the browser or choose All.
3. Select the required test suite or choose All.
4. Trigger the Jenkins build.
5. Jenkins executes the selected Playwright tests.
6. The HTML execution report is published in Jenkins.
7. Email notification is handled through Jenkins' built-in notification functionality.

## Author

**Utkarsh Howale**

GitHub: [UtkarshHowale](https://github.com/UtkarshHowale)
