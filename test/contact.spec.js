
const { test, expect } = require('@playwright/test');
const ContactPage = require('../pageObject/contact.po');

test.describe('Contact Management', () => {

  let contact;

  test.beforeEach(async ({ page }) => {

    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

    await page.locator('#email').fill('dhitalutsab992@gmail.com');
    await page.locator('#password').fill('utsab@123');

    await page.locator('#submit').click();

    // Wait for successful login
    await expect(page).toHaveURL(/contactList/, {
      timeout: 10000
    });

    contact = new ContactPage(page);
  });
  // Edit Contact Test
  test('Edit Contact', async ({ page }) => {

    await contact.editContact();

    // Verify updated contact name
    await expect(
      page.locator('p').filter({
        hasText: 'First Name: UtsabUpdated'
      })
    ).toBeVisible();

  });

  // Delete Contact Test
  test('Delete Contact', async ({ page }) => {

    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

    // Login
    await page.locator('#email').fill('YOUR_EMAIL');
    await page.locator('#password').fill('YOUR_PASSWORD');
    await page.locator('#submit').click();

    await expect(page).toHaveURL(/contactList/);

    // Select contact
    await page.locator('table tr')
      .filter({ hasText: 'UtsabUpdated' })
      .first()
      .click();

    // Accept confirmation
    page.once('dialog', dialog => dialog.accept());

    // Delete
    await page.getByRole('button', {
      name: 'Delete Contact'
    }).click();

    // Verify return to contact list
    await expect(page).toHaveURL(/contactList/);

    // Verify contact is deleted
    await expect(
      page.locator('table tr').filter({
        hasText: 'UtsabUpdated'
      })
    ).toHaveCount(0);

  });
});
