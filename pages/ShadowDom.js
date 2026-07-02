export class ShadowDom {

    constructor(page) {
        this.page = page;

        this.blogLink = page.getByText('Blog');
        this.textBox = page.getByPlaceholder('Enter your full name');
        this.checkbox = page.locator('input[type="checkbox"]');
        this.uploadFile = page.locator('input[type="file"]');
        this.youtubeLink = page.getByText('Youtube');
    }

    async clickBlog() {
        await this.blogLink.click();
    }

    async enterText(name) {
        await this.textBox.fill(name);
    }

    async checkBox() {
        await this.checkbox.check();
    }

    async uncheckBox() {
        await this.checkbox.uncheck();
    }

    async upload(path) {
        await this.uploadFile.setInputFiles(path);
    }

    async clickYoutube() {
        await this.youtubeLink.click();
    }
}