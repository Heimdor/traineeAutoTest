import { expect } from "@playwright/test";

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator("#password");
    this.loginButton = page.locator("#login-button");
    this.errorMessage = page.locator("[data-test='error']");
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
  }

  async goto(baseURL) {
    await this.page.goto(baseURL);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertLoginSuccess() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.inventoryContainer).toBeVisible();
  }

  async assertLoginError(message) {
    await expect(this.errorMessage).toHaveText(new RegExp(message));
  }
}
