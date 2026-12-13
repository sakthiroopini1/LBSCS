const path = require('path');
const { test, expect } = require('@playwright/test');
const { CustomerFormPage } = require('../../../pages/sales/CustomerFormPage');
const { CustomerListPage } = require('../../../pages/sales/CustomerListPage');
const { buildMinimalCustomer, TOASTS } = require('../../../test-data/sales/customerTestData');

const authFile = path.resolve(__dirname, '../../../.auth/user.json');

test.describe('Customer Add — Defaults & Identifiers (CU-001 to CU-009)', () => {
  test('CU-001: Verify default field values on Customer Add', async ({ page }) => {
    const form = new CustomerFormPage(page);
    await form.gotoAdd();

    await expect(form.customerPrefixCombo).toContainText('--Type--');
    await expect(form.gstTreatmentCombo).toContainText('Select GST Treatment');
    await expect(form.taxableCheckbox).toBeChecked();
    await expect(form.taxExemptionCheckbox).not.toBeChecked();

    await form.additionalInfoTab.click();
    await expect(form.levelCombo).toContainText(/Select Level/i);
    await expect(form.creditLimitCombo).toContainText('No Credit Limit');
    await expect(form.currencyCombo).toContainText('Indian Rupee');

    await form.addressDetailsTab.click();
    await expect(form.salesCheckbox).toBeChecked();
    await expect(form.purchaseCheckbox).toBeChecked();
    await expect(form.sameAsBillingCheckbox).not.toBeChecked();
  });

  test('CU-002: Verify mandatory markers (*) on required fields', async ({ page }) => {
    const form = new CustomerFormPage(page);
    await form.gotoAdd();

    await expect(page.getByRole('heading', { name: 'Name *' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Phone *' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'GST Treatment*' })).toBeVisible();

    await form.additionalInfoTab.click();
    await expect(page.getByRole('heading', { name: 'Level*' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Currency*' })).toBeVisible();

    await form.addressDetailsTab.click();
    await expect(page.getByRole('heading', { name: 'Billing Address' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Billing Country*' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Billing State*' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Billing City*' })).toBeVisible();
  });

  test('CU-003: Verify Opening Balance, As of Date, Credit Limit exist and Documents tab is absent on Add', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    await form.gotoAdd();

    await expect(form.openingBalanceInput).toBeVisible();
    await expect(form.asOfDateSection).toBeVisible();
    await expect(form.documentsTab).toHaveCount(0);

    await form.additionalInfoTab.click();
    await expect(form.creditLimitCombo).toBeVisible();
  });

  test('CU-004: Click BACK with and without data returns to list without creating record', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    await list.goto();
    await list.clickAddNew();
    await form.backBtn.click();
    await expect(page).toHaveURL(/\/customer\/list/);

    const unsaved = buildMinimalCustomer({ name: 'CU004 Unsaved Back' });
    await list.clickAddNew();
    await form.nameInput.fill(unsaved.name);
    await form.phoneInput.fill(unsaved.phone);
    await form.backBtn.click();
    await expect(page).toHaveURL(/\/customer\/list/);

    await list.searchBy({ name: unsaved.name });
    await expect(list.rowByText(unsaved.name)).toHaveCount(0);
  });

  test('CU-005, CU-006, CU-007: Customer Code, Customer No, and Acode are auto-generated on creation', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const data = buildMinimalCustomer({ name: 'CU005 Auto Codes' });

    await form.gotoAdd();
    await expect(form.customerNoInput).toBeDisabled();
    await form.fillMandatoryFields(data);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: data.name });
    await list.openEditFor(data.name);

    const codeVal = await form.customerCodeInput.inputValue();
    const noVal = await form.customerNoInput.inputValue();
    expect(codeVal.trim().length).toBeGreaterThan(0);
    expect(noVal.trim().length).toBeGreaterThan(0);

    await form.additionalInfoTab.click();
    const acodeVal = await form.acodeInput.inputValue();
    expect(acodeVal.trim().length).toBeGreaterThan(0);

    await list.safeDeleteIfExists(data.name);
  });

  test('CU-008: Sequential creation produces distinct Customer Code, Customer No, and Acode', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const c1 = buildMinimalCustomer({ name: 'CU008 Seq One' });
    const c2 = buildMinimalCustomer({ name: 'CU008 Seq Two' });

    for (const c of [c1, c2]) {
      await form.gotoAdd();
      await form.fillMandatoryFields(c);
      await form.saveBtn.click();
      await form.expectToast(TOASTS.ADDED);
    }

    await list.goto();
    await list.searchBy({ name: c1.name });
    await list.openEditFor(c1.name);
    const code1 = await form.customerCodeInput.inputValue();
    const no1 = await form.customerNoInput.inputValue();

    await list.goto();
    await list.searchBy({ name: c2.name });
    await list.openEditFor(c2.name);
    const code2 = await form.customerCodeInput.inputValue();
    const no2 = await form.customerNoInput.inputValue();

    expect(code1).not.toEqual(code2);
    expect(no1).not.toEqual(no2);

    await list.safeDeleteIfExists(c1.name);
    await list.safeDeleteIfExists(c2.name);
  });

  test('CU-009: Concurrent creation by two browser contexts generates unique codes without collision', async ({
    browser,
  }) => {
    const contextA = await browser.newContext({ storageState: authFile });
    const contextB = await browser.newContext({ storageState: authFile });
    const pageA = await contextA.newPage();
    const pageB = await contextB.newPage();

    const formA = new CustomerFormPage(pageA);
    const formB = new CustomerFormPage(pageB);
    const listA = new CustomerListPage(pageA);

    const custA = buildMinimalCustomer({ name: 'CU009 Concurrent A' });
    const custB = buildMinimalCustomer({ name: 'CU009 Concurrent B' });

    await Promise.all([formA.gotoAdd(), formB.gotoAdd()]);
    await Promise.all([
      formA.fillMandatoryFields(custA),
      formB.fillMandatoryFields(custB),
    ]);

    await Promise.all([formA.saveBtn.click(), formB.saveBtn.click()]);
    await Promise.all([
      formA.expectToast(TOASTS.ADDED),
      formB.expectToast(TOASTS.ADDED),
    ]);

    await listA.goto();
    await listA.searchBy({ name: custA.name });
    await listA.openEditFor(custA.name);
    const codeA = await formA.customerCodeInput.inputValue();

    await listA.goto();
    await listA.searchBy({ name: custB.name });
    await listA.openEditFor(custB.name);
    const codeB = await formA.customerCodeInput.inputValue();

    expect(codeA).not.toEqual(codeB);

    await listA.safeDeleteIfExists(custA.name);
    await listA.safeDeleteIfExists(custB.name);
    await contextA.close();
    await contextB.close();
  });
});
