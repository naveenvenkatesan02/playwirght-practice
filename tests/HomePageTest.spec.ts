import { HomePage } from "../pages/homepage";
import { test } from "@playwright/test";

test("Home Page", async ({ page,context }) => {
  const homePage = new HomePage(page,context);
  await homePage.goToHomePage();
  await homePage.getHomeHeader();
  await homePage.verifyRadioBtn();
  await homePage.verifySuggestionBox();
  await homePage.verifyDropdown();
  await homePage.verifyCheckBox();
  await homePage.verifySwitchWindow();
  await homePage.verifySwitchTab();
  await homePage.verifyAlert();
  await homePage.verifyProductTable();
  await homePage.verifyFixedTable();
  await homePage.verifyHideFeature();
  await homePage.verifyMouseHover();
  await homePage.verifyFrame();
});
