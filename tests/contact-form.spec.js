const { test, expect } = require('@playwright/test');

test.describe('Safora Contact Us Form', () => {

  test.beforeEach(async ({ page }) => {

    await page.goto('https://safora.se/en/contact.html', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await page.waitForSelector('input[placeholder="Your Name"]');

  });

  // Test 1 - Verify page loads
  test('Verify Contact Us page loads', async ({ page }) => {

    await expect(page).toHaveTitle(/Safora/i);

    await expect(
      page.locator('text=Get In Touch')
    ).toBeVisible();

  });

  // Test 2 - Verify name field
  test('Verify name field accepts input', async ({ page }) => {

    const nameField =
      page.locator('input[placeholder="Your Name"]');

    await nameField.fill('John Doe');

    await expect(nameField)
      .toHaveValue('John Doe');

  });

  // Test 3 - Verify email field
  test('Verify email field accepts input', async ({ page }) => {

    const emailField =
      page.locator('input[placeholder="Email Address"]');

    await emailField.fill('john@example.com');

    await expect(emailField)
      .toHaveValue('john@example.com');

  });

  // Test 4 - Verify phone number field
  test('Verify phone number field accepts input', async ({ page }) => {

    const phoneField =
      page.locator('input[placeholder="Phone Number"]');

    await phoneField.fill('0771234567');

    await expect(phoneField)
      .toHaveValue('0771234567');

  });

  // Test 5 - Verify message textarea
  test('Verify message textarea accepts input', async ({ page }) => {

    const messageField =
      page.locator('textarea[placeholder="Your Message"]');

    await messageField.fill(
      'This is a Playwright automation test message.'
    );

    await expect(messageField)
      .toHaveValue(
        'This is a Playwright automation test message.'
      );

  });

  // Test 6 - Verify Send Message button
  test('Verify Send Message button visible', async ({ page }) => {

    const button =
      page.locator('button:has-text("Send Message")');

    await expect(button)
      .toBeVisible();

  });

  // Test 7 - Verify complete form filling
  test('Verify complete form input', async ({ page }) => {

    await page.fill(
      'input[placeholder="Your Name"]',
      'John Doe'
    );

    await page.fill(
      'input[placeholder="Email Address"]',
      'john@example.com'
    );

    await page.fill(
      'input[placeholder="Phone Number"]',
      '0771234567'
    );

    await page.fill(
      'textarea[placeholder="Your Message"]',
      'Testing Safora contact form using Playwright.'
    );

    await expect(
      page.locator('input[placeholder="Your Name"]')
    ).toHaveValue('John Doe');

    await expect(
      page.locator('input[placeholder="Email Address"]')
    ).toHaveValue('john@example.com');

    await expect(
      page.locator('input[placeholder="Phone Number"]')
    ).toHaveValue('0771234567');

  });

});