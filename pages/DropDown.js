export class DropDown
{

 constructor(page)
 {
  this.page=page;
  this.dropdownselect=page.getByPlaceholder('Select an item');
 
 }
  async selectItem(itemName) {

        // Open dropdown
        await this.dropdownselect.click();

        // Locate the option
        const option = this.page.getByText(itemName, { exact: true });

        // Scroll until the option is visible
        await option.scrollIntoViewIfNeeded();

        // Click the option
        await option.click();
    }
}




