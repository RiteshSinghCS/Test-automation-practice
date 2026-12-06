# Playwright Test Automation Induction

A compact, practical implementation of the **Playwright Induction** sheet in the Test Automation Induction Plan. The examples are intentionally focused: each file demonstrates a workbook topic without adding an unrelated application or excessive framework layers.

## Covered topics

### Core induction
1. Playwright introduction, setup and installation
2. Browsers and contexts
3. Locators and page interactions
4. Assertions
5. Auto-waiting and waiting mechanisms
6. Multiple tabs/windows and iframes
7. Alerts, file uploads and downloads
8. Test runner and fixtures
9. Reporters
10. Page Object Model (POM)
11. Jest / Cucumber
12. Framework walkthrough and hands-on implementation
13. Practice Exercise 1

### Assessment and advanced topics
14. Final assessment
15. Allure report
16. Parallel execution and test configuration
17. CI/CD integration (GitHub Actions; Azure DevOps guidance)

## Requirements and installation

Use a maintained Node.js LTS release supported by the current Playwright release. The current Playwright installation guide lists Node.js 22.x, 24.x or 26.x. Check the official guide if your environment differs.

From this folder:

```bash
npm install
npx playwright install
```

For Windows, if you only need Chromium:

```powershell
npx playwright install chromium
```

Check installation:

```bash
node --version
npx playwright --version
```

## Run the examples

```bash
# Run the Playwright Test suite
npm test

# Run with a visible browser
npm run test:headed

# Open Playwright UI mode
npm run test:ui

# Open the HTML report after a run
npm run report

# Run the Jest unit-test example
npm run test:jest

# Run the Cucumber BDD example
npm run test:cucumber

# Generate and open the Allure report
npm run report:allure
```

The browser interaction examples use small HTML pages created with `page.setContent()`. This keeps the core exercises repeatable and avoids depending on an external training website being online.

## Topic guide

| Workbook topic | Practical location | What to learn |
|---|---|---|
| Setup and installation | This README, `package.json`, `playwright.config.ts` | Install the runner and browser binaries |
| Browsers and contexts | `tests/core/browser-contexts.spec.ts` | Browser, isolated context, page |
| Locators and interactions | `tests/core/locators.spec.ts` | Role, label, placeholder, text, test ID; fill, click, check, select |
| Assertions | `tests/core/assertions.spec.ts` | Web-first assertions and useful matchers |
| Auto-waiting | `tests/core/auto-waiting.spec.ts` | Locator actionability and retrying assertions; avoid fixed sleeps |
| Tabs and frames | `tests/core/pages-and-frames.spec.ts` | Popup event and iframe locator |
| Dialogs, upload, download | `tests/core/dialogs-files.spec.ts` | Dialog handler, `setInputFiles`, download event |
| Runner and fixtures | `tests/fixtures/` | Built-in `page` fixture and a small custom fixture |
| Reporters | `playwright.config.ts` | List, HTML and Allure reporters |
| POM | `tests/pages/` | Encapsulate page locators and user actions |
| Jest / Cucumber | `tests/jest/`, `tests/cucumber/` | Jest unit test and Gherkin BDD scenario |
| Framework walkthrough / hands-on | `tests/framework/` | A small POM-based end-to-end test |
| Practice Exercise 1 | `PRACTICE_EXERCISE.md` | Complete a login-form exercise independently |
| Final assessment | `FINAL_ASSESSMENT.md` | Check conceptual and practical understanding |
| Allure | `playwright.config.ts` | Store Allure results and create a report |
| Parallelism / configuration | `playwright.config.ts`, `tests/advanced/parallel.spec.ts` | Projects, workers, retries and parallel-safe tests |
| CI/CD | `ci/github-actions-playwright.yml` (copy it to the repository-root `.github/workflows/playwright.yml`) | Install dependencies, browsers, run tests and upload reports |

## Important Playwright concepts

- **Browser:** a browser process such as Chromium, Firefox or WebKit.
- **Browser context:** an isolated browser session with its own cookies and storage.
- **Page:** one tab or window inside a browser context.
- **Locator:** a reusable way to find an element. Prefer user-facing locators such as `getByRole()` and `getByLabel()`.
- **Web-first assertion:** an assertion such as `await expect(locator).toBeVisible()` that retries until the condition is met or times out.
- **Fixture:** a managed dependency such as Playwright's built-in `page` fixture.
- **POM:** a design pattern that keeps page-specific locators and actions in page classes.

Avoid fixed waits such as `page.waitForTimeout()` in normal tests. Prefer locator actions and web-first assertions, which automatically wait for the required conditions.

## Reporting

The configuration writes:
- Playwright HTML report to `playwright-report/`
- Allure result files to `allure-results/`

Run `npm run report:allure` to generate and open an Allure report. The Allure CLI is installed as a local development dependency.

## CI/CD

The included GitHub Actions workflow template is `ci/github-actions-playwright.yml`. GitHub only discovers workflows from the repository-root `.github/workflows/` directory, so copy this template to `<repository-root>/.github/workflows/playwright.yml`. It is configured to run commands from the `02-playwright-induction/` folder, install dependencies and Chromium, run the suite, and upload reports.

For Azure DevOps, use the same essential sequence in a pipeline job:
1. Select a supported Node.js version.
2. Run `npm install`.
3. Run `npx playwright install --with-deps chromium` on a compatible Linux agent, or `npx playwright install chromium` on Windows.
4. Run `npm test`.
5. Publish `playwright-report/` as a pipeline artifact.

## Code conventions

- Use `camelCase` for variables and functions and `PascalCase` for classes.
- Keep filenames descriptive and use kebab-case.
- Prefer `getByRole`, `getByLabel`, `getByPlaceholder`, and `getByTestId` over brittle XPath selectors.
- Keep tests independent; do not rely on execution order or shared mutable test data.
- Use `async` / `await` for Playwright operations.
- Keep page-specific selectors and actions inside page objects.
- Never commit passwords, tokens, real customer data, `node_modules/`, test output or generated reports.

## Suggested GitHub commit

```text
Add Playwright induction examples and framework exercises
```

## Official references

- [Playwright installation](https://playwright.dev/docs/intro)
- [Locators](https://playwright.dev/docs/locators)
- [Assertions](https://playwright.dev/docs/test-assertions)
- [Auto-waiting](https://playwright.dev/docs/actionability)
- [Browser contexts and isolation](https://playwright.dev/docs/browser-contexts)
- [Fixtures](https://playwright.dev/docs/test-fixtures)
- [Test configuration](https://playwright.dev/docs/test-configuration)
- [Parallelism](https://playwright.dev/docs/test-parallel)
- [Allure Playwright](https://allurereport.org/docs/playwright/)
