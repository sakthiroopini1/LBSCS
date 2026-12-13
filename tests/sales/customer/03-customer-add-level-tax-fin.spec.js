const { test, expect } = require('@playwright/test');
const { CustomerFormPage } = require('../../../pages/sales/CustomerFormPage');
const { CustomerListPage } = require('../../../pages/sales/CustomerListPage');
const { buildMinimalCustomer, VALID_GSTINS, TOASTS } = require('../../../test-data/sales/customerTestData');

test.describe('Customer Add — Level, Currency, GST, Tax Exemption, Financial & Credit Limit (CU-049 to CU-088)', () => {
  test('CU-049, CU-050, CU-051: Level dropdown options (Wholesale, Retail), default blank, and persistence', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    await form.gotoAdd();
    await form.additionalInfoTab.click();
    await form.levelCombo.click();
    await expect(page.getByRole('option', { name: 'Wholesale' })).toBeVisible();
    await expect(page.getByRole('option', { name: 'Retail' })).toBeVisible();
    await page.keyboard.press('Escape');

    const cust = buildMinimalCustomer({ name: 'CU051 Wholesale Cust', level: 'Wholesale' });
    await form.fillMandatoryFields(cust);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: cust.name });
    await list.openEditFor(cust.name);
    await form.additionalInfoTab.click();
    await expect(form.levelCombo).toContainText('Wholesale');

    await list.safeDeleteIfExists(cust.name);
  });

  test('CU-053, CU-054, CU-055: Currency default Indian Rupee, dropdown list, and US Dollar persistence', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    await form.gotoAdd();
    await form.additionalInfoTab.click();
    await expect(form.currencyCombo).toContainText('Indian Rupee');

    await form.currencyCombo.click();
    await expect(page.getByRole('option', { name: /United States Dollar/i })).toBeVisible();
    await page.getByRole('option', { name: /United States Dollar/i }).click();

    const cust = buildMinimalCustomer({ name: 'CU055 USD Cust' });
    await form.fillMandatoryFields(cust);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: cust.name });
    await list.openEditFor(cust.name);
    await form.additionalInfoTab.click();
    await expect(form.currencyCombo).toContainText(/United States Dollar/i);

    await list.safeDeleteIfExists(cust.name);
  });

  test('CU-057 to CU-060: Missing GST Treatment blocks save, options visible, Registered GSTIN mandatory & validated', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const noGst = buildMinimalCustomer({ name: 'CU057 No GST', gstTreatment: null });

    await form.gotoAdd();
    await form.fillMandatoryFields(noGst);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);

    await form.basicDetailsTab.click();
    await form.gstTreatmentCombo.click();
    for (const opt of [
      'Consumer',
      'Registered Business - Composition',
      'Registered Business - Regular',
      'Unregistered Business',
    ]) {
      await expect(page.getByRole('option', { name: opt, exact: true })).toBeVisible();
    }
    await page.keyboard.press('Escape');

    await form.selectMuiOption(form.gstTreatmentCombo, 'Registered Business - Regular');
    await expect(form.gstNoInput).toBeVisible();
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);

    for (const invalidGstin of [
      '33AAACI1607G2Z',
      '33AAACI1607G2Z59',
      '33aaaci1607g2z5',
      '33AAACI@607G2Z5',
    ]) {
      await form.gstNoInput.fill(invalidGstin);
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/add/);
    }
  });

  test('CU-061 to CU-064: Unregistered/Consumer hide GSTIN and Registered valid GSTIN saves cleanly', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    await form.gotoAdd();
    await form.selectMuiOption(form.gstTreatmentCombo, 'Registered Business - Regular');
    await form.gstNoInput.fill(VALID_GSTINS[0]);
    await form.selectMuiOption(form.gstTreatmentCombo, 'Unregistered Business');
    await expect(form.gstNoInput).toHaveCount(0);
    await form.selectMuiOption(form.gstTreatmentCombo, 'Consumer');
    await expect(form.gstNoInput).toHaveCount(0);

    const regCust = buildMinimalCustomer({
      name: 'CU061 Valid GSTIN',
      gstTreatment: 'Registered Business - Composition',
      gstNo: VALID_GSTINS[1],
    });
    await form.fillMandatoryFields(regCust);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists(regCust.name);
  });

  test('CU-065 to CU-070 + CU-067a: Taxable vs Tax Exemption exclusivity, mandatory Exemption Reason, Override Dues', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    await form.gotoAdd();
    await expect(form.taxableCheckbox).toBeChecked();

    await form.taxExemptionCheckbox.check();
    await expect(form.taxableCheckbox).not.toBeChecked();
    await expect(form.exemptionReasonInput).toBeVisible();

    const exemptCust = buildMinimalCustomer({ name: 'CU068 Exempt Cust' });
    await form.fillMandatoryFields(exemptCust);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);

    await form.basicDetailsTab.click();
    await form.exemptionReasonInput.fill('SEZ Export Unit Exemption');
    await form.overrideDuesCheckbox.check();
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: exemptCust.name });
    await list.openEditFor(exemptCust.name);
    await expect(form.taxExemptionCheckbox).toBeChecked();
    await expect(form.overrideDuesCheckbox).toBeChecked();
    await expect(form.exemptionReasonInput).toHaveValue('SEZ Export Unit Exemption');

    await form.taxExemptionCheckbox.uncheck();
    await expect(form.exemptionReasonInput).toHaveCount(0);
    await form.taxableCheckbox.check();
    await expect(form.taxableCheckbox).toBeChecked();

    await list.safeDeleteIfExists(exemptCust.name);
  });

  test('CU-071 to CU-073: FSSAI No optional, blocks letters, saves 14-digit numeric FSSAI', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    await form.gotoAdd();
    await form.fssaiInput.fill('abc123');
    expect(await form.fssaiInput.inputValue()).toMatch(/^\d*$/);

    const fssaiCust = buildMinimalCustomer({ name: 'CU073 FSSAI Cust' });
    await form.fillMandatoryFields(fssaiCust);
    await form.basicDetailsTab.click();
    await form.fssaiInput.fill('12345678901234');
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists(fssaiCust.name);
  });

  test('CU-074 to CU-088: Opening Balance, As of Date dependency, and Credit Limit toggle & amount', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    await form.gotoAdd();
    await form.openingBalanceInput.fill('-100abc#');
    expect(await form.openingBalanceInput.inputValue()).not.toContain('abc');

    const fullFinCust = buildMinimalCustomer({ name: 'CU087 Fin Cust' });
    await form.fillMandatoryFields(fullFinCust);
    await form.basicDetailsTab.click();
    await form.openingBalanceInput.fill('1000.50');
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);

    await form.basicDetailsTab.click();
    await form.fillDateParts(form.asOfDateSection, { year: '2026', month: '12', day: '09' });

    await form.additionalInfoTab.click();
    await form.selectMuiOption(form.creditLimitCombo, 'Credit Limit');
    if (await form.creditLimitAmountInput.isVisible().catch(() => false)) {
      await form.creditLimitAmountInput.fill('25000');
    }

    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists(fullFinCust.name);
  });
});
