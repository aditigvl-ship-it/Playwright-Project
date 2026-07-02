import{test,expect} from "@playwright/test";
import{PracticeFormPage} from '../pages/PracticeFormPage';
import { draganddrop } from "../pages/draganddrop";

test('Drag and drop', async ({ page }) => {
    const login = new PracticeFormPage(page);
    await login.open();

    await page.pause();   // Inspector opens here

    const dd = new draganddrop(page);
    await dd.dragdrop();

console.log(await dd.target.textContent());

await page.screenshot({ path: 'screenshots/after-drag.png', fullPage: true });
});

