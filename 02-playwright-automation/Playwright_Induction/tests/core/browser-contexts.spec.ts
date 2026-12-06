import { test, expect } from "@playwright/test";

test("browser context isolates cookies between sessions", async ({ browser }) => {
  const firstContext = await browser.newContext();
  const secondContext = await browser.newContext();

  try {
    await firstContext.addCookies([
      {
        name: "session",
        value: "first-user",
        domain: "example.com",
        path: "/",
      },
    ]);

    const firstCookies = await firstContext.cookies("https://example.com");
    const secondCookies = await secondContext.cookies("https://example.com");

    expect(firstCookies.some((cookie) => cookie.name === "session")).toBe(true);
    expect(secondCookies.some((cookie) => cookie.name === "session")).toBe(false);
  } finally {
    await firstContext.close();
    await secondContext.close();
  }
});

test("page is a tab created inside the test context", async ({ page }) => {
  await page.setContent("<h1>Playwright page</h1>");
  await expect(page.getByRole("heading", { name: "Playwright page" })).toBeVisible();
});
