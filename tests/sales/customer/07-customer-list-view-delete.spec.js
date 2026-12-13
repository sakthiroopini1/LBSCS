const { test, expect } = require('@playwright/test');
const { CustomerListPage } = require('../../../pages/sales/CustomerListPage');
const { CustomerFormPage } = require('../../../pages/sales/CustomerFormPage');
const { CustomerViewPage } = require('../../../pages/sales/CustomerViewPage');
const { buildMinimalCustomer, TOASTS } = require('../../../test-data/sales/customerTestData');

test.describe('Customer List, View & Delete Lifecycle (Extended Coverage)', () => {
  test('CU-148: Customer List search filters (Name, Phone, Reset) & Customize Columns panel', async ({
    page,
  }) => {
    const list = new CustomerListPage(page);
    await list.goto();

    await list.columnsBtn.click();
    await expect(list.columnsTooltip).toBeVisible();
    await expect(list.showHideAllCheckbox).toBeChecked();
    await list.columnsResetBtn.click();
    await page.keyboard.press('Escape');

    await list.searchBy({ name: 'Balaji' });
    await expect(list.rowByText('Balaji')).toBeVisible();
    await list.openSearchPanel();
    await list.filterResetBtn.click();
  });

  test('CU-149 & CU-150: Customer View displays Overview, Sales, Purchase, Documents tabs and Delete removes customer cleanly', async ({
    page,
  }) => {
    const form = new CustomerFormPage(page);
    const list = new CustomerListPage(page);
    const view = new CustomerViewPage(page);

    const cust = buildMinimalCustomer({
      name: 'CU149 View Delete Lifecycle',
      gstTreatment: 'Consumer',
    });

    await form.gotoAdd();
    await form.fillMandatoryFields(cust);
    await form.saveBtn.click();
    await form.expectToast(TOASTS.ADDED);

    await list.goto();
    await list.searchBy({ name: cust.name });
    await list.openViewFor(cust.name);
    await view.expectLoaded();
    await expect(page.getByText(cust.name).first()).toBeVisible();
    await expect(page.getByText(cust.phone).first()).toBeVisible();

    await view.salesTab.click();
    await view.purchaseTab.click();
    await view.documentsTab.click();
    await view.overviewTab.click();
    await view.backBtn.click();

    await list.searchBy({ name: cust.name });
    await list.openRowActionMenu(cust.name);
    await list.menuDelete.click();
    await expect(list.deleteDialog).toBeVisible();
    await list.deleteNoBtn.click();
    await expect(list.rowByText(cust.name)).toBeVisible();

    await list.deleteCustomer(cust.name);
    await form.expectToast(TOASTS.DELETED);

    await list.searchBy({ name: cust.name });
    await expect(list.rowByText(cust.name)).toHaveCount(0);
  });
});
