
const { test, expect } = require('@playwright/test');

test('Delete Contact', async ({ page }) => {

  // Open website
  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  // Login
  await page.locator('#email').fill('dhitalutsab992@gmail.com');
  await page.locator('#password').fill('utsab@123');
  await page.locator('#submit').click();

  // Wait for contact list
  await expect(page).toHaveURL(/contactList/);

  // Select contact
  await page.locator('table tr')
    .filter({ hasText: 'UtsabUpdated' })
    .first()
    .click();

  // Accept confirmation dialog
  page.once('dialog', dialog => dialog.accept());

  // Delete contact
  await page.getByRole('button', {
    name: 'Delete Contact'
  }).click();

  // Verify deletion
  await expect(page).toHaveURL(/contactList/);

  await expect(page.locator('table'))
    .not.toContainText('UtsabUpdated');

});
