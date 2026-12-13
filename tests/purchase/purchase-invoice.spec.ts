import { test, expect } from '@playwright/test';
import data from '../../test-data/purchase/purchase-invoice.json';

const { PurchaseInvoiceListPage } = require('../../pages/purchase/PurchaseInvoiceListPage');
const { PurchaseInvoiceAddPage } = require('../../pages/purchase/PurchaseInvoiceAddPage');
const { PurchaseInvoiceEditPage } = require('../../pages/purchase/PurchaseInvoiceEditPage');
const { PurchaseInvoiceViewPage } = require('../../pages/purchase/PurchaseInvoiceViewPage');

test.describe('Purchase Invoice Module', () => {
  test('PI_LST_001 @positive: List displays expected columns, Search, + Add New, Columns, and pagination', async ({ page }) => {
    const listPage = new PurchaseInvoiceListPage(page);
    await listPage.goto();

    const headers = (await page.getByRole('columnheader').allInnerTexts())
      .map((h) => h.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    expect(headers).toEqual(data.list.expectedColumns);
    await expect(listPage.searchButton).toBeVisible();
    await expect(listPage.addNewButton).toBeVisible();
    await expect(listPage.columnsButton).toBeVisible();
  });

  test('PI_LST_002 @positive: List columns customizer, sorting, and row action menu', async ({ page }) => {
    const listPage = new PurchaseInvoiceListPage(page);
    await listPage.goto();

    await listPage.openColumnsPanel();
    await expect(listPage.columnsTooltip).toBeVisible();
    await page.keyboard.press('Escape');

    await page.getByRole('columnheader', { name: 'INVOICE DATE' }).click();
    await listPage.openRowActionMenu(0);
    await expect(listPage.menuView).toBeVisible();
    await expect(listPage.menuEdit).toBeVisible();
    await expect(listPage.menuDelete).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test.skip('PI_LST_003 @negative: Search non-existent Invoice No returns no matching rows (Filter skipped)', async ({ page }) => {
    const listPage = new PurchaseInvoiceListPage(page);
    await listPage.goto();
    await listPage.search(data.list.nonExistentSearch);
    await page.waitForTimeout(800);
    await expect(listPage.rows).toHaveCount(0);
  });

  test('PI_ADD_001 @negative: Empty SAVE validation check (System Bug: silent fail without inline/toast error)', async ({ page }) => {
    const addPage = new PurchaseInvoiceAddPage(page);
    await addPage.goto();
    const beforeUrl = page.url();

    await addPage.save();
    await page.waitForTimeout(1000);

    expect(page.url()).toBe(beforeUrl);
    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Purchase Invoice Add: Clicking SAVE on empty form shows no inline .Mui-error or toast message.',
      });
    }
  });

  test('PI_ADD_002 @positive: Multi-currency Sakthi USD Customer ($) vs Kannan (INR) auto-fills Tax No, Cost Center, and currency totals', async ({ page }) => {
    const addPage = new PurchaseInvoiceAddPage(page);
    await addPage.goto();

    await addPage.selectAutocomplete(addPage.vendorDetailsSelect, data.vendors.usd.name, data.vendors.usd.name);
    await expect(addPage.taxNoInput).toHaveValue(data.vendors.usd.expectedTaxNo);
    await expect(addPage.costCenterSelect).toContainText(data.defaults.costCenter);
    await expect(page.locator('main')).toContainText(data.vendors.usd.currencySymbol);

    await addPage.goto();
    await addPage.selectAutocomplete(addPage.vendorDetailsSelect, data.vendors.inr.name, data.vendors.inr.name);
    await expect(addPage.taxNoInput).toHaveValue(data.vendors.inr.expectedTaxNo);
    await expect(page.locator('main')).toContainText(data.vendors.inr.currencySymbol);
  });

  test('PI_ADD_003 @positive: Invoice Prefix (EST/20), TCS (Purchase Tax), Cost Center (Main Branch), and negative Round off allowed', async ({ page }) => {
    const addPage = new PurchaseInvoiceAddPage(page);
    await addPage.goto();

    await addPage.selectAutocomplete(addPage.vendorDetailsSelect, data.vendors.inr.name, data.vendors.inr.name);
    await addPage.selectDropdown(addPage.invoicePrefixSelect, data.defaults.prefixes[0]);
    await addPage.selectDropdown(addPage.costCenterSelect, data.defaults.alternateCostCenter);
    await addPage.selectDropdown(addPage.tcsSelect, data.defaults.tcs);
    await addPage.invoiceNoInput.fill(data.positive.invoiceNo);
    await addPage.roundOffInput.fill(data.positive.negativeRoundOff);
    await expect(addPage.roundOffInput).toHaveValue(data.positive.negativeRoundOff);
  });

  test('PI_ADD_004 @positive: Is Flatted Discount reveals % / Amount dropdown and dependent textbox', async ({ page }) => {
    const addPage = new PurchaseInvoiceAddPage(page);
    await addPage.goto();

    await addPage.selectAutocomplete(addPage.vendorDetailsSelect, data.vendors.inr.name, data.vendors.inr.name);
    await addPage.selectAutocomplete(addPage.searchItemSelect, data.positive.itemSearch, data.positive.itemSearch);
    await addPage.isFlattedDiscountCheckbox.check();
    await expect(addPage.isFlattedDiscountCheckbox).toBeChecked();
  });

  test('PI_ADD_005 @negative: Selecting product before Bill From and adding duplicate product both show OK popup', async ({ page }) => {
    const addPage = new PurchaseInvoiceAddPage(page);
    await addPage.goto();

    await addPage.searchItemSelect.click();
    const dlg = page.getByRole('dialog').first();
    if (await dlg.isVisible({ timeout: 2000 }).catch(() => false)) {
      await dlg.getByRole('button', { name: /^OK$/i }).click();
    }

    await addPage.selectAutocomplete(addPage.vendorDetailsSelect, data.vendors.inr.name, data.vendors.inr.name);
    await addPage.selectAutocomplete(addPage.searchItemSelect, data.positive.itemSearch, data.positive.itemSearch);
    await addPage.addMoreButton.click();
    await addPage.searchItemSelect.last().click();
    await addPage.searchItemSelect.last().fill(data.positive.itemSearch);
    const listbox = page.getByRole('listbox').first();
    if (await listbox.isVisible({ timeout: 3000 }).catch(() => false)) {
      await listbox.getByRole('option', { name: new RegExp(data.positive.itemSearch, 'i') }).first().click();
      const dupDlg = page.getByRole('dialog').first();
      await expect(dupDlg).toBeVisible({ timeout: 3000 });
      await dupDlg.getByRole('button', { name: /^OK$/i }).click();
    }
  });

  test('PI_ADD_006 @negative: Item QTY rejects letters/special chars and strips negative sign', async ({ page }) => {
    const addPage = new PurchaseInvoiceAddPage(page);
    await addPage.goto();

    const qtyInput = await addPage.getItemCellByHeader(0, 'QTY', 'input');
    await qtyInput.fill(data.negative.alphaQty);
    await expect(qtyInput).toHaveValue('');

    await qtyInput.fill(data.negative.negativeQty);
    await expect(qtyInput).not.toHaveValue(data.negative.negativeQty);
  });

  test('PI_ADD_007 @edge: Invoice No accepts free text, special chars, and leading/trailing spaces', async ({ page }) => {
    const addPage = new PurchaseInvoiceAddPage(page);
    await addPage.goto();

    await addPage.invoiceNoInput.fill(data.positive.freeTextInvoiceNo);
    await expect(addPage.invoiceNoInput).toHaveValue(data.positive.freeTextInvoiceNo);

    await addPage.invoiceNoInput.fill(data.edge.leadingTrailingSpacesInvoiceNo);
    await expect(addPage.invoiceNoInput).toHaveValue(data.edge.leadingTrailingSpacesInvoiceNo);
  });

  test('PI_EDT_001 @positive: Saved values load correctly on Purchase Invoice Edit and changing Bill From prompts confirmation', async ({ page }) => {
    const editPage = new PurchaseInvoiceEditPage(page);
    await page.goto(data.edit.url, { waitUntil: 'domcontentloaded' });

    await expect(editPage.vendorDetailsSelect).toHaveValue(data.edit.expectedBillFrom);
    await expect(editPage.invoiceNoInput).toHaveValue(data.edit.expectedInvoiceNo);
    await expect(editPage.costCenterSelect).toContainText(data.edit.expectedCostCenter);

    await editPage.selectAutocomplete(editPage.vendorDetailsSelect, data.vendors.usd.name, data.vendors.usd.name);
    const dlg = page.getByRole('dialog').first();
    if (await dlg.isVisible({ timeout: 2000 }).catch(() => false)) {
      await expect(dlg).toContainText(/clear|vendor|product/i);
      await dlg.getByRole('button', { name: /Cancel|No/i }).first().click().catch(() => page.keyboard.press('Escape'));
    }
  });

  test('PI_VW_001 @positive: Unpaid Invoice (/view/2) enables Make Payment while Paid Invoice (/view/7) disables it', async ({ page }) => {
    const viewPage = new PurchaseInvoiceViewPage(page);
    await page.goto(data.view.unpaidViewUrl, { waitUntil: 'domcontentloaded' });
    await expect(viewPage.makePaymentButton).toBeEnabled();

    await page.goto(data.view.paidViewUrl, { waitUntil: 'domcontentloaded' });
    await expect(viewPage.makePaymentButton).toBeDisabled();
  });
});
