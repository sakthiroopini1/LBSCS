/**
 * XM-01 | Sales Invoice -> Payment -> Inventory
 * Purpose: verify that selling stock through a Sales Invoice reduces Inventory Stock
 * and that a payment against that invoice updates the invoice status.
 * Records created here carry the description "XM-01 | ... | created by automation".
 */
const { test, expect } = require('@playwright/test');
const { SalesInvoicePage } = require('../../pages/sales/SalesInvoicePage');
const { stockOf } = require('../../utils/inventoryHelpers');
const { annotate, describe, createProduct, createCustomer, COST_CENTER } = require('../../utils/crossModuleHelpers');

const ID = 'XM-01';
const TITLE = 'Sales Invoice -> Payment -> Inventory';
const OPENING = 50;
const SELL_QTY = 10;

test.describe.serial(`${ID} ${TITLE}`, () => {
  let product;
  let customer;

  test('XM-01.1 Create product (opening stock 50) and customer; opening stock shows in Inventory Stock', async ({ page }) => {
    annotate(ID, TITLE, 'Master data setup: product with opening stock + customer');
    product = await createProduct(page, { id: ID, title: TITLE, openingStock: OPENING });
    customer = await createCustomer(page, { id: ID, title: TITLE });
    expect(await stockOf(page, product.sku, COST_CENTER)).toBe(OPENING);
  });

  test('XM-01.2 Sales Invoice for 10 units reduces stock from 50 to 40', async ({ page }) => {
    annotate(ID, TITLE, 'Invoice qty 10 must deduct 10 from Inventory Stock');
    const si = new SalesInvoicePage(page);
    await si.gotoAdd();
    await si.selectAutocomplete(si.billToInput, customer.search, customer.name);
    await si.addItem(0, { search: product.sku, itemName: product.name, qty: SELL_QTY, price: product.salesPrice });
    await si.customerNotesInput.fill(describe(ID, TITLE, `Sales Invoice qty ${SELL_QTY}`));
    await si.saveBtn.click();
    await expect(si.viewHeading.or(si.addNewBtn)).toBeVisible({ timeout: 20000 });
    console.log('[XM-01.2] after save url =', page.url());
    await page.screenshot({ path: 'test-results/xm01-after-invoice-save.png' });

    // Confirm the invoice really exists in the list for this customer
    await si.gotoList();
    await si.openSearchPanel();
    await si.selectAutocomplete(si.filterCustomerCombo, customer.search, customer.name);
    await si.filterApplySearchBtn.click();
    await expect(si.rowByText(customer.name), 'invoice must be saved').toBeVisible({ timeout: 15000 });

    // Stock may be updated asynchronously; poll for up to 60s
    await expect(async () => {
      expect(await stockOf(page, product.sku, COST_CENTER)).toBe(OPENING - SELL_QTY);
    }).toPass({ timeout: 60000, intervals: [3000] });
  });

  test('XM-01.3 Full payment marks the invoice Paid and leaves stock unchanged', async ({ page }) => {
    annotate(ID, TITLE, 'Payment must settle invoice without touching stock');
    const si = new SalesInvoicePage(page);
    await si.gotoList();
    await si.openSearchPanel();
    await si.selectAutocomplete(si.filterCustomerCombo, customer.search, customer.name);
    await si.filterApplySearchBtn.click();
    await expect(si.rowByText(customer.name)).toBeVisible({ timeout: 15000 });
    await si.openRowAction(si.rowByText(customer.name), 'View');
    await si.openMakePayment();
    await si.fillRecordPayment({ mode: 'Cash', comments: describe(ID, TITLE, 'Payment') });
    await si.paymentSaveBtn.click();
    await expect(page.getByText(/paid/i).first()).toBeVisible({ timeout: 20000 });

    expect(await stockOf(page, product.sku, COST_CENTER)).toBe(OPENING - SELL_QTY);
  });
});
