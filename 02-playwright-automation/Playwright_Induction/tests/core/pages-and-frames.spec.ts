import { test, expect } from "@playwright/test";

test("handles a new tab opened by a link", async ({ page }) => {
  await page.setContent(`
    <a href="data:text/html,%3Ch1%3EPopup%20page%3C%2Fh1%3E" target="_blank">Open example</a>
  `);

  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("link", { name: "Open example" }).click();
  const popup = await popupPromise;

  await expect(popup.getByRole("heading", { name: "Popup page" })).toBeVisible();
});

test("locates content inside an iframe", async ({ page }) => {
  await page.setContent(`
    <iframe title="Help frame" srcdoc="<h2>Frame content</h2>"></iframe>
  `);

  const frame = page.frameLocator('iframe[title="Help frame"]');
  await expect(frame.getByRole("heading", { name: "Frame content" })).toBeVisible();
});
