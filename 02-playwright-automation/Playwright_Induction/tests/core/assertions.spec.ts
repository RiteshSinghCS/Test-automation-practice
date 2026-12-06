import { test, expect } from "@playwright/test";

test("uses web-first assertions for visible page state", async ({ page }) => {
  await page.setContent(`
    <h1>Order confirmation</h1>
    <p>Your order has been placed.</p>
    <button disabled>Continue</button>
  `);

  await expect(page.getByRole("heading", { name: "Order confirmation" })).toBeVisible();
  await expect(page.getByText("Your order has been placed.")).toContainText("placed");
  await expect(page.getByRole("button", { name: "Continue" })).toBeDisabled();
  await expect(page).toHaveTitle("");
});
