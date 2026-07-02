import {test,expect } from "@playwright/test";
import{PracticeFormPage} from '../pages/PracticeFormPage';
test('Verify the link', async ({page})=> {

    const pg=new PracticeFormPage(page);
    await pg.open();
    await expect(page).toHaveURL(/playwrightpractice\.html/)
});