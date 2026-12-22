
class ContactPage {

  constructor(page) {
    this.page = page;

    this.addContactBtn = page.locator('#add-contact');

    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.birthdate = page.locator('#birthdate');
    this.email = page.locator('#email');
    this.phone = page.locator('#phone');
    this.street1 = page.locator('#street1');
    this.street2 = page.locator('#street2');
    this.city = page.locator('#city');
    this.stateProvince = page.locator('#stateProvince');
    this.postalCode = page.locator('#postalCode');
    this.country = page.locator('#country');

    this.submitBtn = page.locator('#submit');

    // Edit and Delete locators
    this.deleteBtn = page.locator('#delete');
  }

  // Add Contact
  async addContact() {
    await this.addContactBtn.click();

    await this.firstName.fill('Utsab');
    await this.lastName.fill('Dhital');
    await this.birthdate.fill('2002-05-15');
    await this.email.fill('utsabtest456@gmail.com');
    await this.phone.fill('9800000000');
    await this.street1.fill('Kathmandu');
    await this.street2.fill('Baneshwor');
    await this.city.fill('Kathmandu');
    await this.stateProvince.fill('Bagmati');
    await this.postalCode.fill('44600');
    await this.country.fill('Nepal');

    await this.submitBtn.click();
  }

  // Edit Contact

  async editContact() {

    // Select contact from contact list
    await this.page.locator('table tr').filter({
      hasText: 'Utsab'
    }).first().click();

    // Open edit form
    await this.page.getByRole('button', {
      name: 'Edit Contact'
    }).click();

    // Update contact details
    await this.firstName.fill('UtsabUpdated');
    await this.lastName.fill('Dhital');

    // Save changes
    await this.submitBtn.click();
  }

  // Delete Contact
  async deleteContact() {
    await this.page.locator('table tr').filter({
      hasText: 'UtsabUpdated'
    }).first().click();

    this.page.once('dialog', dialog => dialog.accept());

    await this.deleteBtn.click();
  }
}

module.exports = ContactPage;
