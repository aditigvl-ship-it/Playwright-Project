export class lgetByText
{
constructor(page)
{
    this.page=page;

this.para1=  this.page.getByText('This paragraph contains some important text that you might want to locate.');
this.para2= this.page.getByText('Another paragraph with colored text for demonstration.');
this.list1= this.page.getByText('List item 1');
this.list2= this.page.getByText('List item 2');
this.spl=  this.page.getByText('Special');
this.btn= this.page.getByText('Submit Form');
this.info= this.page.getByText('Click the button above to submit your information.');

}
}

