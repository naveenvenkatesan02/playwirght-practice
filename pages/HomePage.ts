import {
  Page,
  Locator,
  expect,
  BrowserContext,
  FrameLocator,
} from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly pageHeader: Locator;
  readonly radioBtn: Locator;
  readonly suggestionBox: Locator;
  readonly suggestedList: Locator;
  readonly dropdown: Locator;
  readonly checkbox: Locator;
  readonly switchWindow: Locator;
  readonly switchTab: Locator;
  readonly alertTxtBox: Locator;
  readonly alertBtn: Locator;
  readonly confirmBtn: Locator;
  readonly productTable: Locator;
  readonly fixedTable: Locator;
  readonly totalNumberTxt: Locator;
  readonly hideBtn: Locator;
  readonly hiddenTxtBox: Locator;
  readonly showBtn: Locator;
  readonly mouseHover: Locator;
  readonly mouseHoverReloadOpt: Locator;
  readonly iframe: FrameLocator;
  readonly frameHeader: Locator;

  constructor(page: Page, context: BrowserContext) {
    this.page = page;
    this.context = context;
    this.pageHeader = page.locator("body h1");
    this.radioBtn = page.locator("input[value='radio2']");
    this.suggestionBox = page.locator("#autocomplete");
    this.suggestedList = page.locator(".ui-menu-item-wrapper");
    this.dropdown = page.locator("#dropdown-class-example");
    this.checkbox = page.locator("#checkBoxOption2");
    this.switchWindow = page.getByRole("button", { name: "Open Window" });
    this.switchTab = page.locator("#opentab");
    this.alertTxtBox = page.locator("#name");
    this.alertBtn = page.locator("#alertbtn");
    this.confirmBtn = page.locator("#confirmbtn");
    this.productTable = page.locator("table[name='courses'] tr");
    this.fixedTable = page.locator(".tableFixHead tbody tr td:nth-child(4)");
    this.totalNumberTxt = page.locator(".totalAmount");
    this.hideBtn = page.locator("#hide-textbox");
    this.hiddenTxtBox = page.locator("#displayed-text");
    this.showBtn = page.locator("#show-textbox");
    this.mouseHover = page.locator(" #mousehover");
    this.mouseHoverReloadOpt = page.locator(".mouse-hover a");
    this.iframe = page.frameLocator("#courses-iframe");
    this.frameHeader = page.locator("div[class='col-md-6 text-left'] h2");
  }

  async goToHomePage() {
    await this.page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  }

  async getHomeHeader() {
    await expect(this.pageHeader).toBeVisible();
  }

  async verifyRadioBtn() {
    await this.radioBtn.click();
    await expect(this.radioBtn).toBeChecked();
  }

  async verifySuggestionBox() {
    await this.suggestionBox.pressSequentially("Ger");
    await this.suggestedList.filter({ hasText: "Germany" }).click();
  }

  async verifyDropdown() {
    await this.dropdown.selectOption("Option3");
  }

  async verifyCheckBox() {
    await this.checkbox.check();
    await expect(this.checkbox).toBeChecked();
  }

  async verifySwitchWindow() {
    const [newWindow] = await Promise.all([
      this.context.waitForEvent("page"),
      await this.switchWindow.click(),
    ]);

    await newWindow.waitForLoadState();
    await expect(newWindow.locator("span[class='inline-block']")).toBeVisible();
    await newWindow.close();
  }

  async verifySwitchTab() {
    const [newTab] = await Promise.all([
      this.context.waitForEvent("page"),
      await this.switchTab.click(),
    ]);

    await newTab.waitForLoadState();
    await expect(newTab.locator("span[class='inline-block']")).toBeVisible();
    await newTab.close();
  }

  async verifyAlert() {
    const enteredTxt = "Jack";
    await this.alertTxtBox.fill(enteredTxt);
    this.page.once("dialog", async (dialog) => {
      const alertTxt = dialog.message();
      expect(alertTxt).toContain(enteredTxt);
      await dialog.accept();
    });
    await this.alertBtn.click();

    this.page.once("dialog", async (dialog) => {
      await dialog.dismiss();
    });
    await this.confirmBtn.click();
  }

  async verifyProductTable() {
    const rows = await this.productTable.count();
    for (let i = 1; i < rows; i++) {
      const columns = await this.productTable
        .nth(i)
        .locator("td")
        .allTextContents();
      console.log(columns);
    }
  }

  async verifyFixedTable() {
    const totalRows = await this.fixedTable.count();
    const numbers = (await this.fixedTable.allTextContents()).map(Number);
    let count = 0;
    for (let i = 0; i < totalRows; i++) {
      // const columns = (await this.fixedTable.nth(i).allTextContents()).map(Number);
      count = count + numbers[i];
    }
    await expect(this.totalNumberTxt).toContainText(count.toString());
  }

  async verifyHideFeature() {
    await this.hideBtn.click();
    await expect(this.hiddenTxtBox).toBeHidden();
    await this.showBtn.click();
    await expect(this.hiddenTxtBox).toBeVisible();
  }

  async verifyMouseHover() {
    await this.mouseHover.hover();
    await this.mouseHoverReloadOpt.filter({ hasText: "Reload" }).click();
  }

  async verifyFrame() {
    const headerTxt = await this.iframe.locator(this.frameHeader).textContent();
    expect(headerTxt).toContain("QA Career");
  }
}
