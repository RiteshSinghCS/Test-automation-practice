import { test, expect } from "@playwright/test";

// Each test is independent and safe to run in a worker process.
test("parallel example A: validates a heading", async ({ page }) => {
  await page.setContent("<h1>Automation</h1>");
  await expect(page.getByRole("heading", { name: "Automation" })).toBeVisible();
});

test("parallel example B: validates a status", async ({ page }) => {
  await page.setContent('<p role="status">Ready</p>');
  await expect(page.getByRole("status")).toHaveText("Ready");
});
