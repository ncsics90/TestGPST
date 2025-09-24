// @ts-check
import { test, expect } from '@playwright/test';
import CheckBox from '../pages/CheckBox';
import FileUpload from '../pages/FileUpload';
import Input from '../pages/Input';
import { uploadData } from '../data/uploadData';


// Navigate to the URL
test('Navigate to URL', async ({ page }) => {

  try {
    const checkBox = new CheckBox(page);
    await checkBox.navigateUrl('https://the-internet.herokuapp.com/');
  } catch (error) {
    console.error("Failed  to navigate URL ", error);
    throw error; // Rethrow the error to ensure the test fails
  }

});

// Click the link & tick the check box
test('Tick the Check Boxe', async ({ page }) => {

  try {
    const checkBox = new CheckBox(page);
    await checkBox.navigateUrl('https://the-internet.herokuapp.com/');
    await checkBox.clickTheLink();
    await checkBox.tickTheBox();
  } catch (error) {
    console.error("Failed to tick the check box ", error);
    throw error; // Rethrow the error to ensure the test fails
  }

});

// Upload the file
test('Upload the file', async ({ page }) => {

  try {
    const fileUpload = new FileUpload(page);
    const filePath = uploadData.filepath;
    const fileName = uploadData.filename;

    await fileUpload.navigateUrl('https://the-internet.herokuapp.com/upload');

    await fileUpload.uploadFile(filePath);

    await fileUpload.clickSubmit();

    const rawtext = await fileUpload.uploadAssertion.textContent();
    const text = rawtext.trim();
    expect(text).toBe(fileName);

  }
  catch (error) {
    console.error('Error during file upload test:', error);
    throw error; // Rethrow the error to ensure the test fails
  }

});


// Click the link & enter number
test('Enter a number', async ({ page }) => {

  try {
    const input = new Input(page);
    await input.navigateUrl('https://the-internet.herokuapp.com/');
    await input.clickTheLink();
    await input.enterNumber('10');
  } catch (error) {
    console.error("Failed to Upload the file", error);
    throw error; // Rethrow the error to ensure the test fails
  }

});


