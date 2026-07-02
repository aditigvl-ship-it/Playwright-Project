import { test } from "@playwright/test";
import { PracticeFormPage } from "../pages/PracticeFormPage";
import { DropDown } from "../pages/DropDown";
test("Select Item 94", async ({ page }) => {

    const login = new PracticeFormPage(page);
    await login.open();
    const dp= new DropDown(page);
    await dp.selectItem("Item 94");
    await page.screenshot({path:'screenshots/dropdwon.jpg'});
   

});