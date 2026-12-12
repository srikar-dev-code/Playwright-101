import { test, expect } from '@playwright/test';

const sampleFormUrl = 'https://www.testmuai.com/selenium-playground/';
const message = "Welcome to TestMu AI";

test.describe('Sample Form Demo', () => {
  test('should submit the form successfully', async ({ page }) => {
    await page.goto(sampleFormUrl);

    // Navigate to Simple Form Demo
    await page.getByRole('link', { name: 'Simple Form Demo' }).click();
    await expect(page).toHaveURL(/.*simple-form-demo/);

    // Fill the input
    await page.locator('input#user-message').fill(message);

    // Click the correct button
    await page.getByRole('button', { name: 'Get Checked Value' }).click();

    // Assert the echoed message
    await expect(page.locator('#message')).toHaveText(message);
  });
});
