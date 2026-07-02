export class fileUpload
{
 constructor(page)
 {

     this.page=page;
     this.file1=page.locator('//input[@type="file"]').nth(0);
     //this.file2=page.locator('//input[@type="file"]').nth(1);
      this.btn=page.getByRole('button', {name:'Upload Single File'});
      this.msg=page.locator('#singleFileStatus');
 }

 async upload()
 {
    await this.file1.setInputFiles('test-data/a.jpg');
   // await this.file2.setInputFiles('test-data/b.jpg');
    await this.btn.click();
 }

}