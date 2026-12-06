import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";

test("framework walkthrough: user can sign in through the LoginPage object", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.signIn("qa.user", "example-password");

  await expect(loginPage.message).toHaveText("Signed in");
});
