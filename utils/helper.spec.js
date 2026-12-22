const { test, expect } = require('@playwright/test');

test('Delete Contact', async ({ page }) => {

  // Login
  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  await page.locator('#email').fill('dhitalutsab992@gmail.com');
  await page.locator('#password').fill('utsab@123');
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/contactList/);

  // Create contact
  await page.locator('#add-contact').click();

  await page.locator('#firstName').fill('DeleteTest');
  await page.locator('#lastName').fill('User');
  await page.locator('#birthdate').fill('2002-05-15');
  await page.locator('#email').fill('deletetest@example.com');
  await page.locator('#phone').fill('9800000000');
  await page.locator('#street1').fill('Kathmandu');
  await page.locator('#city').fill('Kathmandu');
  await page.locator('#stateProvince').fill('Bagmati');
  await page.locator('#postalCode').fill('44600');
  await page.locator('#country').fill('Nepal');

  await page.locator('#submit').click();

  // Open newly created contact
  await page.locator('table tr')
    .filter({ hasText: 'DeleteTest' })
    .first()
    .click();

  // Accept confirmation
  page.once('dialog', dialog => dialog.accept());

  // Delete contact
  await page.getByRole('button', {
    name: 'Delete Contact'
  }).click();

  // Verify deletion
  await expect(page).toHaveURL(/contactList/);

  await expect(
    page.locator('table tr').filter({
      hasText: 'DeleteTest'
    })
  ).toHaveCount(0);

});