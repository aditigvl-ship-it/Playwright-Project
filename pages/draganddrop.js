export class draganddrop
{

  constructor(page)
  {
      this.page=page;
      //locators
    this.source = page.locator('//*[@id="draggable"]');
    this.target = page.locator('//*[@id="droppable"]');

 }

 async dragdrop() {
    const sourceBox = await this.source.boundingBox();
    const targetBox = await this.target.boundingBox();

    if (!sourceBox || !targetBox) {
        throw new Error('Source or target element not found.');
    }

    await this.page.mouse.move(
        sourceBox.x + sourceBox.width / 2,
        sourceBox.y + sourceBox.height / 2
    );
    await this.page.mouse.down();

    await this.page.mouse.move(
        targetBox.x + targetBox.width / 2,
        targetBox.y + targetBox.height / 2
    );

    await this.page.mouse.up();
}

}
  