import { test, expect } from "@playwright/test";

test("locates elements and performs common form interactions", async ({ page }) => {
  await page.setContent(`
    <form>
      <label for="fullName">Full name</label>
      <input id="fullName" placeholder="Enter your name" />
      <label><input type="checkbox" id="terms" /> Accept terms</label>
      <label for="country">Country</label>
      <select id="country">
        <option value="">Choose</option>
        <option value="in">India</option>
        <option value="us">United States</option>
      </select>
      <button type="button" data-testid="save-button">Save</button>
      <p role="status"></p>
    </form>
  `);

  await page.getByLabel("Full name").fill("Ritesh");
  await expect(page.getByPlaceholder("Enter your name")).toHaveValue("Ritesh");
  await page.getByRole("checkbox", { name: "Accept terms" }).check();
  await page.getByLabel("Country").selectOption("in");
  await page.getByTestId("save-button").click();
  await expect(page.getByRole("status")).toBeVisible();
});
