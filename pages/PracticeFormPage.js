
export class PracticeFormPage
{
  constructor(page)
  {
    this.page=page;
  }
  async open()
  {
   await this.page.goto('/');
   await this.page.getByRole('link', {name:'PlaywrightPractice'}).click();
    
  }
  
}