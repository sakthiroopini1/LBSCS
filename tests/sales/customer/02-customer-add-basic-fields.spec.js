const { test, expect } = require('@playwright/test');
const { CustomerFormPage } = require('../../../pages/sales/CustomerFormPage');
const { CustomerListPage } = require('../../../pages/sales/CustomerListPage');
const { buildMinimalCustomer, uniquePhone, TOASTS } = require('../../../test-data/sales/customerTestData');

test.describe('Customer Add — Name, Prefix, Company, DOB, Phone, WhatsApp, Email (CU-010 to CU-048)', () => {
  test('CU-010 & CU-019: Name hint text visible and 3-letter minimum name saves cleanly', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const data = buildMinimalCustomer({ name: 'Abc' });

    await form.gotoAdd();
    await expect(form.nameHintText).toBeVisible();

    await form.fillMandatoryFields(data);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists('Abc');
  });

  test('CU-011, CU-012, CU-013: Rejects Name < 3 letters, blank Name, and whitespace-only Name', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const base = buildMinimalCustomer();

    await form.gotoAdd();
    await form.fillMandatoryFields(base);
    await form.basicDetailsTab.click();

    for (const invalidName of ['Ab', '', '   ']) {
      await form.nameInput.fill(invalidName);
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/add/);
    }
  });

  test('CU-014 & CU-015: Leading/trailing spaces and digits/symbols in Name save cleanly', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    const spaced = buildMinimalCustomer({ name: '  Ravi Kumar  ' });
    await form.gotoAdd();
    await form.fillMandatoryFields(spaced);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);
    await list.safeDeleteIfExists('Ravi Kumar');

    const special = buildMinimalCustomer({ name: 'Ravi123 @#' });
    await form.gotoAdd();
    await form.fillMandatoryFields(special);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);
    await list.safeDeleteIfExists('Ravi123 @#');
  });

  test('CU-016: 255+ char Name handled without crash', async ({ page }) => {
    const form = new CustomerFormPage(page);
    await form.gotoAdd();
    const longName = 'A'.repeat(260);
    await form.nameInput.fill(longName);
    const actualVal = await form.nameInput.inputValue();
    expect(actualVal.length).toBeLessThanOrEqual(260);
  });

  test('CU-017: Duplicate Customer Name allowed with distinct phone numbers', async ({ page }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const sharedName = 'CU017 Shared Name';

    const c1 = buildMinimalCustomer({ name: sharedName, phone: uniquePhone() });
    const c2 = buildMinimalCustomer({ name: sharedName, phone: uniquePhone() });

    for (const c of [c1, c2]) {
      await form.gotoAdd();
      await form.fillMandatoryFields(c);
      await form.saveBtn.click();
      await form.expectToast(TOASTS.ADDED);
    }

    await list.safeDeleteIfExists(sharedName);
    await list.safeDeleteIfExists(sharedName);
  });

  test('CU-018: XSS / SQL injection payloads in Name stored safely as plain text', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    let dialogTriggered = false;
    page.on('dialog', () => {
      dialogTriggered = true;
    });

    const payloadName = "<script>alert(1)</script> ' OR 1=1 --";
    const data = buildMinimalCustomer({ name: payloadName });

    await form.gotoAdd();
    await form.fillMandatoryFields(data);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);
    expect(dialogTriggered).toBe(false);

    await list.safeDeleteIfExists(payloadName);
  });

  test('CU-020: Customer without optional Prefix and Company Name saves cleanly', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const minimal = buildMinimalCustomer({ name: 'CU020 No Prefix' });

    await form.gotoAdd();
    await form.fillMandatoryFields(minimal);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists(minimal.name);
  });

  test('CU-021, CU-022, CU-023: Prefix (19-) & Company Name optional and persisted on Edit', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const withPrefix = buildMinimalCustomer({ name: 'CU021 With Prefix' });

    await form.gotoAdd();
    await form.fillMandatoryFields(withPrefix);
    await form.basicDetailsTab.click();
    await form.selectMuiOption(form.customerPrefixCombo, '19-');
    await form.companyNameInput.fill('Stutzen Tech Pvt Ltd');
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: withPrefix.name });
    await list.openEditFor(withPrefix.name);
    await expect(form.customerPrefixCombo).toContainText('19-');
    await expect(form.companyNameInput).toHaveValue('Stutzen Tech Pvt Ltd');

    await list.safeDeleteIfExists(withPrefix.name);
  });

  test('CU-024 to CU-026: DOB optional and past date accepted', async ({ page }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const pastDobCust = buildMinimalCustomer({ name: 'CU025 Past DOB' });

    await form.gotoAdd();
    await form.fillMandatoryFields(pastDobCust);
    await form.basicDetailsTab.click();
    await expect(form.dobCalendarBtn).toBeEnabled();
    await form.fillDateParts(form.dobSection, { year: '1995', month: '05', day: '15' });
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists(pastDobCust.name);
  });

  test('CU-027 to CU-029: Future DOB rejected and non-numeric DOB input ignored', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const futureDobCust = buildMinimalCustomer({ name: 'CU027 Future DOB' });

    await form.gotoAdd();
    await form.fillMandatoryFields(futureDobCust);
    await form.basicDetailsTab.click();
    await form.fillDateParts(form.dobSection, { year: '2099', month: '12', day: '31' });
    await form.saveBtn.click();
    await expect(page).toHaveURL(/\/add/);

    await form.dobDaySpin.click();
    await page.keyboard.type('abc');
    await expect(form.dobDaySpin).not.toContainText('abc');
  });

  test('CU-030 to CU-037: Phone mandatory, numeric-only mask, and length bounds', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const base = buildMinimalCustomer();

    await form.gotoAdd();
    await form.fillMandatoryFields({ ...base, phone: '' });
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);

    await form.phoneInput.fill('abc123+-()#');
    expect(await form.phoneInput.inputValue()).toMatch(/^\d*$/);

    for (const badPhone of ['12345', '9876543210123456']) {
      await form.phoneInput.fill(badPhone);
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/add/);
    }
  });

  test('CU-038, CU-039, CU-040: Duplicate phone blocked on Add and Edit, allowed when keeping own phone', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    const cust1 = buildMinimalCustomer({ name: 'CU038 Primary Phone' });
    const cust2 = buildMinimalCustomer({ name: 'CU039 Secondary Phone' });

    await form.gotoAdd();
    await form.fillMandatoryFields(cust1);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await form.gotoAdd();
    await form.fillMandatoryFields({ ...cust2, phone: cust1.phone });
    await form.saveBtn.click();
    await expect(page).toHaveURL(/\/add/);

    await form.basicDetailsTab.click();
    await form.phoneInput.fill(cust2.phone);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: cust2.name });
    await list.openEditFor(cust2.name);
    await form.phoneInput.fill(cust1.phone);
    await form.saveBtn.click();
    await expect(page).toHaveURL(/\/edit\//);

    await form.phoneInput.fill(cust2.phone);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.UPDATED);

    await list.safeDeleteIfExists(cust1.name);
    await list.safeDeleteIfExists(cust2.name);
  });

  test('CU-041 to CU-047: WhatsApp numeric mask and invalid Email formats rejected', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const base = buildMinimalCustomer({ name: 'CU047 Email Check' });

    await form.gotoAdd();
    await form.additionalInfoTab.click();
    await form.whatsappInput.fill('abc+-12345');
    expect(await form.whatsappInput.inputValue()).toMatch(/^\d*$/);

    await form.fillMandatoryFields(base);
    await form.basicDetailsTab.click();
    for (const badEmail of ['abc', 'a@', '@b.com', 'a b@c.com', 'a@b.com, c@d.com']) {
      await form.emailInput.fill(badEmail);
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/add/);
    }
  });

  test('CU-048: Valid Email and WhatsApp same as Phone saves cleanly', async ({ page }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const base = buildMinimalCustomer({ name: 'CU048 Email Whatsapp' });

    await form.gotoAdd();
    await form.fillMandatoryFields(base);
    await form.basicDetailsTab.click();
    await form.emailInput.fill('ravi@example.com');
    await form.additionalInfoTab.click();
    await form.whatsappInput.fill(base.phone);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists(base.name);
  });
});
