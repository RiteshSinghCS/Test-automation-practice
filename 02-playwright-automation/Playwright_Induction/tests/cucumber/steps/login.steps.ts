import { Given, When, Then, After, setWorldConstructor } from "@cucumber/cucumber";
import { Browser, Page } from "@playwright/test";
import { chromium } from "playwright";
import assert from "node:assert/strict";

class LoginWorld {
  browser!: Browser;
  page!: Page;
}

setWorldConstructor(LoginWorld);

Given("the login form is open", async function (this: LoginWorld) {
  this.browser = await chromium.launch();
  this.page = await this.browser.newPage();
  await this.page.setContent(`
    <form>
      <label for="username">Username</label>
      <input id="username" />
      <button type="submit">Sign in</button>
      <p role="status"></p>
    </form>
    <script>
      document.querySelector("form").addEventListener("submit", (event) => {
        event.preventDefault();
        document.querySelector('[role="status"]').textContent = "Signed in";
      });
    </script>
  `);
});

When("the user signs in as {string}", async function (this: LoginWorld, username: string) {
  await this.page.getByLabel("Username").fill(username);
  await this.page.getByRole("button", { name: "Sign in" }).click();
});

Then("a signed-in confirmation is displayed", async function (this: LoginWorld) {
  const message = await this.page.getByRole("status").textContent();
  assert.equal(message, "Signed in");
});

After(async function (this: LoginWorld) {
  await this.browser?.close();
});
