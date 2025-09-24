/**
* @author Nuwan Subasinghe
* @created 2025-09-24
* @updated 2025-09-24
* @description This class handles file upload operations using Playwright.  
*/


export default class FileUpload {

    constructor(page) {
        this.page = page;
        this.clickLink = page.locator('//*[@id="content"]/ul/li[18]/a');
        this.setFIle = page.locator('//*[@id="file-upload"]');
        this.submitButton = page.locator('input[type="submit"]');
        this.uploadAssertion = page.locator('//*[@id="uploaded-files"]');
    }

    // Navigate to the URL
    async navigateUrl(url) {
        try {
            await this.page.goto(url);
        } catch (error) {
            console.error("Failed to navigate to " + error);
            throw error; // Rethrow the error to ensure the test fails
        }
    }

    async clickTheLink() {
        try {
            await this.clickLink.click();
        } catch (error) {
            console.error("Failed to click the Link " + error);
            throw error; // Rethrow the error to ensure the test fails
        }
    }

    async uploadFile(filePath) {
        try {
            await this.setFIle.setInputFiles(filePath);
        } catch (error) {
            console.error("Failed to select the file " + error);
            throw error; // Rethrow the error to ensure the test fails
        }
    }

    async clickSubmit() {
        try {
            await this.submitButton.click();
        } catch (error) {
            console.error("Failed to click submit " + url, error);
            throw error; // Rethrow the error to ensure the test fails
        }
    }
}
