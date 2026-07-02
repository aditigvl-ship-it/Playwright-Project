import{test,expect} from "@playwright/test";
import{PracticeFormPage} from '../pages/PracticeFormPage';
import{lgetByText}  from '../pages/lgetByText';

test('Verify text' , async({page})=>{
const pf=new PracticeFormPage(page);
await pf.open();
const lt= new lgetByText(page);
await expect(lt.para1).toHaveText('This paragraph contains some important text that you might want to locate.');
await expect(lt.para2).toHaveText('Another paragraph with colored text for demonstration.');
await expect(lt.list1).toHaveText('List item 1');
await expect(lt.list2).toContainText('List item 2');
await expect(lt.btn).toHaveText('Submit Form');
await expect(lt.btn).toHaveText('Submit Form');
await expect(lt.btn).toBeEnabled();
await expect(lt.btn).toBeVisible();
await expect(lt.info).toHaveText('Click the button above to submit your information.');


 });












