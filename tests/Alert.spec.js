import{test,expect} from "@playwright/test";
import{PracticeFormPage} from '../pages/PracticeFormPage';
import{Alert} from '../pages/Alert'

test.describe('All alerts', ()=> {
      let login;
      let al;
 test.beforeEach('before each', async ({page})=> {

   
     login=new PracticeFormPage(page);
      await login.open();
     al=new Alert(page);
       
   });
 
  test('Simple Alert', async ({page}) => {
    page.on('dialog',async (dialog)=> {
    console.log('Alert Message:',dialog.message());
    await dialog.accept();
     });
    
   await al.clickSimpleAlert();
 }); 
test('Confirmation Alert - Cancel', async ({ page }) => {

        page.on('dialog', async (dialog) => {

            console.log("Confirmation Message:", dialog.message());

            await dialog.dismiss();

        });

        await al.clickConfirmationAlert();

    });
     test('Prompt Alert - Accept', async ({ page }) => {

        page.on('dialog', async (dialog) => {

            console.log("Prompt Message:", dialog.message());

            await dialog.accept("Aditi");

        });

        await al.clickPromptAlert();

    });

    test('Prompt Alert - Cancel', async ({ page }) => {

        page.on('dialog', async (dialog) => {

            console.log("Prompt Message:", dialog.message());

            await dialog.dismiss();

        });

        await al.clickPromptAlert();

    });

});