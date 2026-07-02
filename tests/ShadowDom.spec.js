import { test } from "@playwright/test";
import { PracticeFormPage } from "../pages/PracticeFormPage";
import { ShadowDom } from "../pages/ShadowDom";

test.describe("Shadow DOM", () => {

    let login;
    let shadow;

    test.beforeEach(async ({ page }) => {

        login = new PracticeFormPage(page);
        await login.open();

        shadow = new ShadowDom(page);

    });

    test("Fill textbox inside Shadow DOM", async ({ page }) => {

        await shadow.enterText("Aditi");

    });

});