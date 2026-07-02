import{test,expect} from "@playwright/test";
import{PracticeFormPage} from "../pages/PracticeFormPage";
import{lgetBylable} from "../pages/lgetBylable";

test('Test with label', async ({page})=>{

const login=new PracticeFormPage(page);
await login.open();
const lp=new lgetBylable(page);
await lp.EnterEmail('aditi@gmail.com');
await lp.EnterPassword('abc@123');
await lp.EnterAge('30');
await lp.SelectExpress();

await expect(lp.email).toHaveValue('aditi@gmail.com');
await expect(lp.pass).toHaveValue('abc@123');
await expect(lp.age).toHaveValue('30');
await expect(lp.ship).toBeChecked();
});