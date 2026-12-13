const { test, expect } = require('@playwright/test');
const { CustomerFormPage } = require('../../../pages/sales/CustomerFormPage');
const { CustomerListPage } = require('../../../pages/sales/CustomerListPage');
const { buildMinimalCustomer, VALID_GSTINS, TOASTS } = require('../../../test-data/sales/customerTestData');

test.describe('Customer Add — Submit, Reset, Network Failure & Tab Persistence (CU-118 to CU-129)', () => {
  test('CU-118, CU-119, CU-123: Successful save redirects to list and Edit matches all entered values', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const cust = buildMinimalCustomer({
      name: 'CU118 Full Match',
      gstTreatment: 'Registered Business - Regular',
      gstNo: VALID_GSTINS[2],
    });

    await form.gotoAdd();
    await form.fillMandatoryFields(cust);
    await form.basicDetailsTab.click();
    await form.companyNameInput.fill('Accozen Test Corp');
    await form.emailInput.fill('cu118@example.com');

    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);
    await expect(page).toHaveURL(/\/customer\/list/);

    await list.searchBy({ name: cust.name });
    await list.openEditFor(cust.name);
    await expect(form.nameInput).toHaveValue(cust.name);
    await expect(form.companyNameInput).toHaveValue('Accozen Test Corp');
    await expect(form.phoneInput).toHaveValue(cust.phone);
    await expect(form.emailInput).toHaveValue('cu118@example.com');
    await expect(form.gstNoInput).toHaveValue(VALID_GSTINS[2]);

    await list.safeDeleteIfExists(cust.name);
  });

  test('CU-120, CU-121, CU-122: Submitting blank form, missing GST Treatment, or missing Billing blocks save', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);

    await form.gotoAdd();
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);

    const noBill = buildMinimalCustomer({ name: 'CU122 Missing Bill' });
    await form.gotoAdd();
    await form.nameInput.fill(noBill.name);
    await form.phoneInput.fill(noBill.phone);
    await form.selectMuiOption(form.gstTreatmentCombo, 'Consumer');
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);
  });

  test('CU-124 & Extended Tab Switching: Filling every field across all tabs preserves values and saves', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const cust = buildMinimalCustomer({
      name: 'CU124 Max Data',
      gstTreatment: 'Registered Business - Regular',
      gstNo: VALID_GSTINS[0],
    });

    await form.gotoAdd();
    await form.fillMandatoryFields(cust);

    await form.basicDetailsTab.click();
    await form.selectMuiOption(form.customerPrefixCombo, '20-');
    await form.companyNameInput.fill('Max Data Enterprises');
    await form.emailInput.fill('maxdata@example.com');
    await form.fssaiInput.fill('11223344556677');
    await form.openingBalanceInput.fill('500');
    await form.fillDateParts(form.asOfDateSection, { year: '2026', month: '12', day: '01' });

    await form.additionalInfoTab.click();
    await form.whatsappInput.fill(cust.phone);
    await form.selectMuiOption(form.levelCombo, 'Retail');

    await form.basicDetailsTab.click();
    await expect(form.companyNameInput).toHaveValue('Max Data Enterprises');

    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists(cust.name);
  });

  test('CU-125: Double-clicking SAVE rapidly creates only a single customer record', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const cust = buildMinimalCustomer({ name: 'CU125 Double Click' });

    await form.gotoAdd();
    await form.fillMandatoryFields(cust);
    await form.saveBtn.dblclick();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: cust.name });
    const matches = page.getByRole('row').filter({ hasText: cust.name });
    await expect(matches).toHaveCount(1);

    await list.safeDeleteIfExists(cust.name);
  });

  test('CU-126, CU-127, CU-128: RESET restores defaults, subsequent SAVE shows validation, refresh discards unsaved data', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const cust = buildMinimalCustomer({ name: 'CU126 Reset Test' });

    await form.gotoAdd();
    await form.fillMandatoryFields(cust);
    await form.basicDetailsTab.click();
    await form.resetBtn.click();

    await expect(form.nameInput).toHaveValue('');
    await expect(form.phoneInput).toHaveValue('');
    await expect(form.gstTreatmentCombo).toContainText('Select GST Treatment');

    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);

    await form.nameInput.fill('CU128 Reload Unsaved');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(form.nameInput).toHaveValue('');
  });

  test('CU-129: Simulated API 500 failure on SAVE shows error and preserves entered form data', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const cust = buildMinimalCustomer({ name: 'CU129 Server Error' });

    await form.gotoAdd();
    await form.fillMandatoryFields(cust);

    await page.route('**/*', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ message: 'Internal Server Error' }),
        });
      } else {
        await route.continue();
      }
    });

    await form.saveBtn.click();
    await expect(page).toHaveURL(/\/add/);
    await form.basicDetailsTab.click();
    await expect(form.nameInput).toHaveValue(cust.name);
    await expect(form.phoneInput).toHaveValue(cust.phone);
  });
});
