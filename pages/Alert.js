export class Alert {

    constructor(page) {
        this.page = page;

        this.simpleAlert = page.getByRole('button', {
            name: 'Simple Alert'
        });

        this.confirmationAlert = page.getByRole('button', {
            name: 'Confirmation Alert'
        });

        this.promptAlert = page.getByRole('button', {
            name: 'Prompt Alert'
        });
    }

    async clickSimpleAlert() {
        await this.simpleAlert.click();
    }

    async clickConfirmationAlert() {
        await this.confirmationAlert.click();
    }

    async clickPromptAlert() {
        await this.promptAlert.click();
    }
}