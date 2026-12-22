import { test, expect } from "../fixtures/Fixtures";

test("Verify Login", async ({ loginPage }) => {
  await loginPage.verifyLogin(
    "https://eventhub.rahulshettyacademy.com/login",
    "99887766@gmail.com",
    "Naveen@123",
  );
  await loginPage.verifyHomePageHeader();
});
