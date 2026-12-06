import { test, expect } from "./custom-fixtures";

test("custom fixture provides a prepared page", async ({ readyPage }) => {
  await expect(readyPage.getByRole("heading", { name: "Fixture-ready page" })).toBeVisible();
});
