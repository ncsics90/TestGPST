/**
* @author Nuwan Subasinghe
* @created 2025-09-24
* @updated 2025-09-24
* @description Thsis class is to handle the check boxes.
*/

export default class CheckBox {

  constructor(page) {
    this.page = page;
    this.clickCheckboxLink = page.locator('//*[@id="content"]/ul/li[6]/a');
    this.tickCheckBox = page.locator('//*[@id="checkboxes"]/input[1]');
  }

  // Navigate to the URL
  async navigateUrl(url) {
    try {
    await this.page.goto(url);
    } catch (error) {
      console.error(`Failed to navigate to : ` + url, error);
      throw error; // Rethrow the error to ensure the test fails
    }
  }

  // Click the check box link
  async clickTheLink() {
    try {
    await this.clickCheckboxLink.click();
    } catch (error) {
      console.error("Failed to clik the element" + error);
      throw error; // Rethrow the error to ensure the test fails
    }
  }


  // Navigate to the URL
  async tickTheBox() {
    try {
    await this.tickCheckBox.check();
    } catch (error) {
      console.error(`Failed to tick the element : ` + url, error);
      throw error; // Rethrow the error to ensure the test fails
    }
  }
}
