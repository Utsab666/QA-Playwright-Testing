const { test, expect } = require('@playwright/test');

test('Login page test', async ({ page }) => {

  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  // Enter your registered credentials
  await page.fill('#email', 'dhitalutsab992@gmail.com');
  await page.fill('#password', 'utsab@123');

  // Click Login
  await page.click('#submit');

  // Verify successful login
  await expect(page).toHaveURL(/contactList/);

  console.log('Login successful');

});