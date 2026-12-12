import { test, expect } from "@playwright/test";

const Url = 'https://www.testmuai.com/selenium-playground/';

class InputFormPage {
  constructor(page) {
    this.page = page;
    this.formSubmissionLink = page.getByRole('link', { name: 'Input Form Submit' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.nameField = page.locator('input[name="name"]');
    this.emailField = page.locator('input[name="email"]').nth(1); 
    this.passwordField = page.locator('input[name="password"]');
    this.companyField = page.locator('#company')
    this.websiteField = page.locator('#websitename');
    this.countryDropdown = page.locator('//select[@name="country"]');
    this.cityField = page.locator('#inputCity');
    this.addressField_1 = page.locator("//input[@name='address_line1']");
    this.addressField_2 = page.locator("//input[@name='address_line2']");
    this.stateField = page.locator('#inputState');
    this.zipCodeField = page.locator('#inputZip');
    this.successMessage = page.getByText('Thanks for contacting us, we will get back to you shortly.')


  }

  async LaunchThePage() {
    await this.page.goto(Url);
  }

  async NavigateToSubmitForm() {
    await this.formSubmissionLink.click();
  }

  async Submitform(){
    await this.submitButton.click();
  }

  async fillFormWithValidData() {
    await this.nameField.fill('Gowri Prabhu Kiran');
    await this.page.waitForTimeout(5000); // Wait for 1 second to ensure the field is filled
    await this.emailField.fill('gowri.prabhu.kiran@gmail.com');
    await this.passwordField.fill('Password123');
    await this.companyField.fill('Self Employed');
    await this.websiteField.fill('https://www.hakunaatata.com');
    await this.countryDropdown.selectOption('United States');
    await this.cityField.fill('New York');
    await this.addressField_1.fill('123 Main Street');
    await this.addressField_2.fill('Apt 4B');
    await this.stateField.fill('NY');
    await this.zipCodeField.fill('10001');
  }
}

test.describe('Sample Form Demo', () => {
  test('Submit the form successfully', async ({ page }) => {
    const inputFormPage = new InputFormPage(page);

    await inputFormPage.LaunchThePage();

    await expect(inputFormPage.formSubmissionLink).toBeVisible();
    await inputFormPage.NavigateToSubmitForm();
    await inputFormPage.Submitform();
    const nameValidationMessage = await inputFormPage.nameField.evaluate(el => el.validationMessage);
    const validMessages = ["Please fill out this field.","Fill out this field"];
    expect(validMessages).toContain(nameValidationMessage);

    await inputFormPage.fillFormWithValidData();
    await inputFormPage.Submitform();
    await expect(inputFormPage.successMessage).toBeVisible();

  });
});

