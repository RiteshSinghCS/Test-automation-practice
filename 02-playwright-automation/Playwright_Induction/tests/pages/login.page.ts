import { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly message: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByLabel("Username");
    this.passwordInput = page.getByLabel("Password");
    this.signInButton = page.getByRole("button", { name: "Sign in" });
    this.message = page.getByRole("status");
  }

  async open(): Promise<void> {
    await this.page.setContent(`
      <form>
        <label for="username">Username</label>
        <input id="username" />
        <label for="password">Password</label>
        <input id="password" type="password" />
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
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}
