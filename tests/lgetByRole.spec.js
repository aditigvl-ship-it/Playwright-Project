import {test,expect} from "@playwright/test";
import{PracticeFormPage} from '../pages/PracticeFormPage';
import{lgetByRole} from '../pages/lgetByRole';

test('Find locator by getByRole and checkbox', async({page})=> {

 const pg=new PracticeFormPage(page);
 await pg.open();
 const lp=new lgetByRole(page);
 await lp.rolebased();
 await expect(
        page.getByRole('textbox', { name: 'Username' })
    ).toHaveValue('Aditi');

    
 await lp.checkbx();
await expect(
        page.getByRole('checkbox', { name: 'Accept terms' })
    ).toBeChecked();

});