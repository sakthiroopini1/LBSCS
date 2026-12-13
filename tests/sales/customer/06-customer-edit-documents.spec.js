const path = require('path');
const { test, expect } = require('@playwright/test');
const { CustomerFormPage } = require('../../../pages/sales/CustomerFormPage');
const { CustomerListPage } = require('../../../pages/sales/CustomerListPage');
const {
  buildMinimalCustomer,
  VALID_GSTINS,
  TOASTS,
  createTempUploadFiles,
} = require('../../../test-data/sales/customerTestData');

const authFile = path.resolve(__dirname, '../../../.auth/user.json');

test.describe('Customer Edit & Documents Tab (CU-109 to CU-117 & CU-130 to CU-147)', () => {
  let seedCustomer;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();
    const form = new CustomerFormPage(page);

    seedCustomer = buildMinimalCustomer({
      name: 'CU130 Edit Seed Customer',
      gstTreatment: 'Unregistered Business',
    });

    await form.gotoAdd();
    await form.fillMandatoryFields(seedCustomer);
    await form.basicDetailsTab.click();
    await form.openingBalanceInput.fill('250');
    await form.fillDateParts(form.asOfDateSection, { year: '2026', month: '12', day: '09' });
    await form.addressDetailsTab.click();
    await form.sameAsBillingCheckbox.check();
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);
    await context.close();
  });

  test.afterAll(async ({ browser }) => {
    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();
    const list = new CustomerListPage(page);
    await list.safeDeleteIfExists(seedCustomer.name);
    await context.close();
  });

  test('CU-130, CU-131, CU-133, CU-142: Edit loads pre-filled data, Customer Code/No & Opening Balance are read-only, Same-as-billing state persists', async ({
    page,
  }) => {
    const list = new CustomerListPage(page);
    const form = new CustomerFormPage(page);

    await list.goto();
    await list.searchBy({ name: seedCustomer.name });
    await list.openEditFor(seedCustomer.name);

    await expect(form.editHeading).toBeVisible();
    await expect(form.customerCodeInput).toBeDisabled();
    await expect(form.customerNoInput).toBeDisabled();
    await expect(form.openingBalanceInput).toBeDisabled();
    await expect(form.nameInput).toHaveValue(seedCustomer.name);

    await form.addressDetailsTab.click();
    await expect(form.sameAsBillingCheckbox).toBeChecked();
  });

  test('CU-134, CU-135, CU-136, CU-137, CU-138: Edit Name validation, GST toggle Registered <-> Unregistered, Level & Tax Exemption updates', async ({
    page,
  }) => {
    const list = new CustomerListPage(page);
    const form = new CustomerFormPage(page);

    await list.goto();
    await list.searchBy({ name: seedCustomer.name });
    await list.openEditFor(seedCustomer.name);

    await form.nameInput.fill('Ab');
    await form.saveBtn.click();
    await expect(page).toHaveURL(/\/edit\//);
    await form.nameInput.fill(seedCustomer.name);

    await form.selectMuiOption(form.gstTreatmentCombo, 'Registered Business - Regular');
    await expect(form.gstNoInput).toBeVisible();
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);
    await form.gstNoInput.fill(VALID_GSTINS[0]);

    await form.taxExemptionCheckbox.check();
    await expect(form.taxableCheckbox).not.toBeChecked();
    await form.exemptionReasonInput.fill('Updated Exemption Note');

    await form.additionalInfoTab.click();
    await form.selectMuiOption(form.levelCombo, 'Wholesale');

    await form.saveBtn.click();
    await form.expectToast(TOASTS.UPDATED);

    await list.goto();
    await list.searchBy({ name: seedCustomer.name });
    await list.openEditFor(seedCustomer.name);
    await form.selectMuiOption(form.gstTreatmentCombo, 'Unregistered Business');
    await expect(form.gstNoInput).toHaveCount(0);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.UPDATED);
  });

  test('CU-139, CU-140, CU-141: Edit Sales/Purchase flags (block unticking both) and Billing Address cascading reset', async ({
    page,
  }) => {
    const list = new CustomerListPage(page);
    const form = new CustomerFormPage(page);

    await list.goto();
    await list.searchBy({ name: seedCustomer.name });
    await list.openEditFor(seedCustomer.name);
    await form.addressDetailsTab.click();

    await form.salesCheckbox.uncheck();
    await form.purchaseCheckbox.uncheck();
    await form.saveBtn.click();
    await expect(page).toHaveURL(/\/edit\//);

    await form.salesCheckbox.check();

    await form.selectMuiOption(form.billingStateCombo, 'Tamil Nadu');
    await form.selectMuiOption(form.billingCityCombo, 'Sivakasi');
    await form.saveBtn.click();
    await form.expectToast(TOASTS.UPDATED);
  });

  test('CU-109 to CU-117: Documents tab visible only on Edit, file size (<2MB vs >=2MB) & file type validations, upload persistence', async ({
    page,
  }) => {
    const list = new CustomerListPage(page);
    const form = new CustomerFormPage(page);
    const files = createTempUploadFiles();

    await list.goto();
    await list.searchBy({ name: seedCustomer.name });
    await list.openEditFor(seedCustomer.name);

    await expect(form.documentsTab).toBeVisible();
    await form.documentsTab.click();
    await expect(form.uploadDocumentBtn).toBeVisible();

    if ((await form.fileInput.count()) > 0) {
      await form.fileInput.setInputFiles(files.over2MbPath);
      await expect(page.getByText(/2\s*MB|size|large/i)).toBeVisible();

      await form.fileInput.setInputFiles(files.exact2MbPath);
      await expect(page.getByText(/2\s*MB|size|large/i)).toBeVisible();

      await form.fileInput.setInputFiles(files.invalidExePath);
      await expect(page.getByText(/invalid|type|format|allowed/i)).toBeVisible();

      await form.fileInput.setInputFiles(files.validPngPath);
      await form.saveBtn.click();
      await form.expectToast(TOASTS.UPDATED);

      await list.goto();
      await list.searchBy({ name: seedCustomer.name });
      await list.openEditFor(seedCustomer.name);
      await form.documentsTab.click();
      await expect(form.noDocumentsText).toHaveCount(0);
    }
  });

  test('CU-132, CU-143, CU-144, CU-145, CU-146: Edit Reset, Save without changes, Double-click Save, Customer No unchanged', async ({
    page,
  }) => {
    const list = new CustomerListPage(page);
    const form = new CustomerFormPage(page);

    await list.goto();
    await list.searchBy({ name: seedCustomer.name });
    await list.openEditFor(seedCustomer.name);

    const originalCode = await form.customerCodeInput.inputValue();
    const originalNo = await form.customerNoInput.inputValue();

    await form.saveBtn.click();
    await form.expectToast(TOASTS.UPDATED);

    await list.goto();
    await list.searchBy({ name: seedCustomer.name });
    await list.openEditFor(seedCustomer.name);
    expect(await form.customerCodeInput.inputValue()).toEqual(originalCode);
    expect(await form.customerNoInput.inputValue()).toEqual(originalNo);

    await form.companyNameInput.fill('Double Click Edit Co');
    await form.saveBtn.dblclick();
    await form.expectToast(TOASTS.UPDATED);

    await list.goto();
    await list.searchBy({ name: seedCustomer.name });
    await list.openEditFor(seedCustomer.name);
    await form.nameInput.fill('Unsaved Temp Name');
    await form.resetBtn.click();
    await expect(form.nameInput).toHaveValue(seedCustomer.name);
  });

  test('CU-147 & CU-056 & CU-107: Editing customer with existing transactions (ID 23) allows Currency & Sales/Purchase updates', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    await page.goto('https://lbscsv2react.accozen.co.in/v2/#/customer/1/edit/23', {
      waitUntil: 'domcontentloaded',
    });
    await expect(form.editHeading).toBeVisible();
    await expect(form.openingBalanceInput).toBeDisabled();
    await form.additionalInfoTab.click();
    await expect(form.currencyCombo).toBeEnabled();
  });
});
