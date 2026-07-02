export class lgetByRole
{
 constructor(page)
 {
    this.page=page;
 }
 
 async rolebased()
 {
    await this.page.getByRole('textbox',{name:'Username'}).fill('Aditi');

 }
 async checkbx()
 {
    await this.page.getByRole('checkbox',{name:'Accept terms'}).check();
 }

}