import { Page, Locator, expect, BrowserContext } from "@playwright/test";

export class HomePage {
    readonly page:Page;
    readonly context:BrowserContext;
    readonly pageHeader:Locator;
    readonly radioBtn: Locator
    readonly suggestionBox: Locator;
    readonly suggestedList: Locator;
    readonly dropdown: Locator;
    readonly checkbox: Locator;
    readonly switchWindow: Locator;
    readonly switchTab: Locator;

    constructor(page:Page, context:BrowserContext){
        this.page = page;
        this.context=context;
        this.pageHeader = page.locator("body h1");
        this.radioBtn = page.locator("input[value='radio2']");
        this.suggestionBox = page.locator("#autocomplete");
        this.suggestedList = page.locator(".ui-menu-item-wrapper");
        this.dropdown = page.locator("#dropdown-class-example");
        this.checkbox = page.locator('#checkBoxOption2');
        this.switchWindow = page.getByRole("button",{name:"Open Window"});
        this.switchTab = page.locator("#opentab");

    }

    async goToHomePage(){
        await this.page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    }

    async getHomeHeader(){
        await expect(this.pageHeader).toBeVisible();
    }

    async verifyRadioBtn(){
        await this.radioBtn.click();
        await expect(this.radioBtn).toBeChecked();
    }

    async verifySuggestionBox(){
        await this.suggestionBox.pressSequentially("Ger");
        await this.suggestedList.filter({hasText:'Germany'}).click();
    }

    async verifyDropdown(){
        await this.dropdown.selectOption("Option3");
    }

    async verifyCheckBox(){
        await this.checkbox.check();
        await expect(this.checkbox).toBeChecked();
    }

    async verifySwitchWindow(){

        const[newWindow] = await Promise.all([
            this.context.waitForEvent("page"),
            await this.switchWindow.click()
        ]); 

        await newWindow.waitForLoadState();
        await expect(newWindow.locator("span[class='inline-block']")).toBeVisible();
        await newWindow.close();
    }

    async verifySwitchTab(){
        const[newTab] = await Promise.all([
            this.context.waitForEvent("page"),
            await this.switchTab.click()
        ]);

        await newTab.waitForLoadState();
        await expect(newTab.locator("span[class='inline-block']")).toBeVisible();
        await newTab.close();
    }


}
