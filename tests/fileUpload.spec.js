import{test,expect} from "@playwright/test";
import{PracticeFormPage} from "../pages/PracticeFormPage";
import { fileUpload } from "../pages/fileUpload";
import * as allure from "allure-js-commons";

test('Upload file', async ({page})=>{

     await allure.owner("Aditi");
  await allure.severity("critical");
  await allure.feature("File Upload");
  await allure.story("Single File Upload");
const login=new PracticeFormPage(page);
await login.open();
const fu=new fileUpload(page);
await fu.upload();
await page.screenshot({path:'screenshots/upload.png'});
await expect(fu.msg).toContainText('a.jpg');

});