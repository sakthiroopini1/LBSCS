const { test, expect } = require('@playwright/test');
const { CustomerFormPage } = require('../../../pages/sales/CustomerFormPage');
const { CustomerListPage } = require('../../../pages/sales/CustomerListPage');
const { buildMinimalCustomer, TOASTS } = require('../../../test-data/sales/customerTestData');

test.describe('Customer Add — Address Cascading, Same-as-Billing & Sales/Purchase Flags (CU-089 to CU-108)', () => {
  test('CU-089: Billing Address mandatory blocks save', async ({ page }) => {
    const form = new CustomerFormPage(page);
    const noBill = buildMinimalCustomer({ name: 'CU089 No Billing', billingAddress: '' });

    await form.gotoAdd();
    await form.nameInput.fill(noBill.name);
    await form.phoneInput.fill(noBill.phone);
    await form.selectMuiOption(form.gstTreatmentCombo, 'Consumer');
    await form.saveBtn.click();
    await form.expectToast(TOASTS.REQUIRED);
  });

  test('CU-090: Shipping Address optional saves cleanly', async ({ page }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const noShip = buildMinimalCustomer({ name: 'CU090 No Shipping' });

    await form.gotoAdd();
    await form.fillMandatoryFields(noShip);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.safeDeleteIfExists(noShip.name);
  });

  test('CU-091 to CU-095 & CU-100: Cascading Country -> State -> City reset behavior & single address limit', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    await form.gotoAdd();
    await form.addressDetailsTab.click();

    await expect(page.getByRole('button', { name: /add address/i })).toHaveCount(0);

    await form.selectMuiOption(form.billingCountryCombo, 'India');
    await form.selectMuiOption(form.billingStateCombo, 'Tamil Nadu');
    await form.selectMuiOption(form.billingCityCombo, 'Sivakasi');

    await form.billingPostCodeInput.fill('abc12');
    await expect(form.billingPostCodeInput).toHaveValue('abc12');

    await form.selectMuiOption(form.billingStateCombo, 'Kerala');
    await expect(form.billingCityCombo).toContainText(/Select Billing City/i);
  });

  test('CU-096 to CU-099 & CU-101: Is Shipping Address Same As Billing Address copy, independence, and Edit persistence', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const cust = buildMinimalCustomer({ name: 'CU096 Same Address' });

    await form.gotoAdd();
    await form.fillMandatoryFields(cust);
    await form.addressDetailsTab.click();
    await form.billingPostCodeInput.fill('626123');

    await form.sameAsBillingCheckbox.check();
    await expect(form.shippingAddressInput).toHaveValue(cust.billingAddress);
    await expect(form.shippingPostCodeInput).toHaveValue('626123');

    await form.billingAddressInput.fill('99 Updated Billing Road');
    await expect(form.shippingAddressInput).toHaveValue('99 Updated Billing Road');

    await form.sameAsBillingCheckbox.uncheck();
    await form.shippingAddressInput.fill('44 Custom Shipping Lane');
    await expect(form.billingAddressInput).toHaveValue('99 Updated Billing Road');

    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: cust.name });
    await list.openEditFor(cust.name);
    await form.addressDetailsTab.click();
    await expect(form.billingStateCombo).toContainText('Tamil Nadu');
    await expect(form.billingCityCombo).toContainText('Sivakasi');

    await list.safeDeleteIfExists(cust.name);
  });

  test('CU-102 & CU-103: Sales & Purchase checkboxes default both ticked and at least one mandatory', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const bothUnticked = buildMinimalCustomer({ name: 'CU103 No Flags' });

    await form.gotoAdd();
    await form.fillMandatoryFields(bothUnticked);
    await form.addressDetailsTab.click();
    await expect(form.salesCheckbox).toBeChecked();
    await expect(form.purchaseCheckbox).toBeChecked();
    await form.salesCheckbox.uncheck();
    await form.purchaseCheckbox.uncheck();
    await form.saveBtn.click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('CU-104 & CU-105: Sales-only and Purchase-only customers save cleanly', async ({ page }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);

    const salesOnly = buildMinimalCustomer({ name: 'CU104 Sales Only' });
    await form.gotoAdd();
    await form.fillMandatoryFields(salesOnly);
    await form.addressDetailsTab.click();
    await form.purchaseCheckbox.uncheck();
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);
    await list.safeDeleteIfExists(salesOnly.name);

    const purchaseOnly = buildMinimalCustomer({ name: 'CU105 Purchase Only' });
    await form.gotoAdd();
    await form.fillMandatoryFields(purchaseOnly);
    await form.addressDetailsTab.click();
    await form.salesCheckbox.uncheck();
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);
    await list.safeDeleteIfExists(purchaseOnly.name);
  });
});
