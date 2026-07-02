export class lgetBylable
{
 constructor(page)
 {
    this.page=page;
    //locator
    this.email=this.page.getByLabel('Email Address');
    this.pass=this.page.getByLabel('Password');
    this.age=this.page.getByLabel('Your Age');
    this.ship=this.page.getByLabel('Express');
  }
 async EnterEmail(email)
 {
   await this.email.fill(email);
 }
 async EnterPassword(pass)
{
    await this.pass.fill(pass);
}
async EnterAge(age)
{
await this.age.fill(age);

}
async SelectExpress(ship)
{
    await this.ship.check();
}


}