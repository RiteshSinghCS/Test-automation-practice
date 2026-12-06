import { test, expect } from "@playwright/test";

test("locator action waits until the button becomes enabled", async ({ page }) => {
  await page.setContent(`
    <button id="submit" disabled>Submit</button>
    <script>
      setTimeout(() => {
        document.querySelector("#submit").disabled = false;
      }, 250);
    </script>
  `);

  // click() waits for the locator to become actionable; no fixed sleep is needed.
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByRole("button", { name: "Submit" })).toBeEnabled();
});
