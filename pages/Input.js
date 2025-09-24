/**
* @author Nuwan Subasinghe
* @created 2025-09-24
* @updated 2025-09-24
* @description Thsis class is to handle the check boxes.
*/

export default class CheckBox {

  constructor(page) {
    this.page = page;
    this.inputLink = page.locator('//*[@id="content"]/ul/li[27]/a');
    this.numberField = page.locator('//*[@id="content"]/div/div/div/input');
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

  // Click the input link
  async clickTheLink() {
    try {
    await this.inputLink.click();
    } catch (error) {
      console.error("Failed to clik the link " + error);
      throw error; // Rethrow the error to ensure the test fails
    }
  }


  // click the input field
  async enterNumber(number) {
    try {
    await this.numberField.fill(number);
    } catch (error) {
      console.error(`Failed to tick the element : ` + url, error);
      throw error; // Rethrow the error to ensure the test fails
    }
  }
}
