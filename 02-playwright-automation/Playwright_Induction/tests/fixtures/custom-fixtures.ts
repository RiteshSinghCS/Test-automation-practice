import { test as base, expect, Page } from "@playwright/test";

type TestFixtures = {
  readyPage: Page;
};

export const test = base.extend<TestFixtures>({
  readyPage: async ({ page }, use) => {
    await page.setContent("<h1>Fixture-ready page</h1>");
    await use(page);
    // Any fixture-specific cleanup would go here.
  },
});

export { expect };
