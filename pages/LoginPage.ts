import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly emailTxt: Locator;
  readonly passwordTxt: Locator;
  readonly signBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailTxt = page.locator("#email");
    this.passwordTxt = page.locator("#password");
    this.signBtn = page.getByRole("button", { name: "Sign In" });
  }

  async verifyLogin(URL: string, email: string, password: string) {
    await this.page.goto(URL);
    await this.emailTxt.fill(email);
    await this.passwordTxt.fill(password);
    await this.signBtn.click();
  }

  async verifyHomePageHeader() {
    await expect(
      this.page.getByRole("heading", { name: "Discover & Book" }),
    ).toBeVisible();
  }
}
