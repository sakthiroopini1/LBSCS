const { expect, test } = require('@playwright/test');
const { ProductsAddPage } = require('../pages/product-service/ProductsAddPage');
const { CustomerFormPage } = require('../pages/sales/CustomerFormPage');
const { buildMinimalCustomer } = require('../test-data/sales/customerTestData');

const COST_CENTER = 'Sivakasi';

/** Unique suffix so every scenario run owns its master data. */
const uniq = () => `${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 90 + 10)}`;

/**
 * Traceability text written into every record's Description/Notes field.
 * @param {string} id    scenario id e.g. 'XM-01'
 * @param {string} title scenario title
 * @param {string} role  what this record is for in the scenario
 */
const describe = (id, title, role) => `${id} | ${title} | ${role} | created by automation`;

/** Adds scenario id/title to the Playwright report so each test states which case it covers. */
function annotate(id, title, purpose) {
  test.info().annotations.push({ type: 'cross-module', description: `${id} | ${title} | ${purpose}` });
}

/** Creates a product with Track Stock + opening stock. Returns { name, sku, openingStock }. */
async function createProduct(page, { id, title, openingStock, salesPrice = 100, purchasePrice = 60, minStock = 0 }) {
  const u = uniq();
  const name = `${id}-PROD-${u}`;
  const sku = `${id}-SKU-${u}`;
  const p = new ProductsAddPage(page);
  await p.goto();
  await expect(page.getByRole('heading', { name: /Product Add/i }).first()).toBeVisible({ timeout: 30000 });
  await p.enterTheNameInput.fill(name);
  await p.enterTheSkuInput.fill(sku);

  await p.uomSelect.click();
  await page.locator('[role="option"]:not([aria-disabled="true"])').first().click();
  await p.taxPreferenceSelect.click();
  await page.getByRole('option', { name: 'Taxable', exact: true }).click();
  await p.taxSelect.click();
  await page.locator('[role="option"]:not([aria-disabled="true"])').first().click();
  await p.selectHsnCodeSelect.click();
  await page.locator('[role="option"]:not([aria-disabled="true"])').first().click();
  await p.purchasePriceWithoutTaxAmountInput.fill(String(purchasePrice));
  await p.priceWithoutTaxAmountInput.fill(String(salesPrice));
  for (const [input, acct] of [[p.selectSalesAccountSelect, 'Sales'], [p.selectPurchaseAccountSelect, 'Purchase']]) {
    await input.click();
    await input.fill(acct);
    await page.locator('[role="option"]:not([aria-disabled="true"])').first().click();
  }

  // Track Stock checkbox reveals Opening Stock / Min Stock
  await page.getByText('Track Stock').first().click();
  await page.locator('#text-field-opening_stock').fill(String(openingStock));
  await page.locator('#text-field-min_stock_qty').fill(String(minStock));
  await p.enterTheDescriptionInput.fill(describe(id, title, `Product with opening stock ${openingStock}`));

  await p.save();
  await expect(page.getByRole('heading', { name: /Product Add/i })).toBeHidden({ timeout: 20000 });
  return { name, sku, openingStock, salesPrice };
}

/** Creates a customer through the Customer Add screen. Returns { name }. */
async function createCustomer(page, { id, title }) {
  const cust = buildMinimalCustomer({ name: `${id} Cust ${uniq()}` });
  const form = new CustomerFormPage(page);
  await form.gotoAdd();
  await form.fillMandatoryFields(cust);
  // Customer form has no Description field, so the traceability text goes into Company Name
  await form.basicDetailsTab.click();
  await form.companyNameInput.fill(describe(id, title, 'Customer'));
  await form.saveBtn.click();
  await form.expectToast(require('../test-data/sales/customerTestData').TOASTS.ADDED);
  return { name: cust.name, search: cust.name.slice(0, 12), description: describe(id, title, 'Customer') };
}

module.exports = { COST_CENTER, uniq, describe, annotate, createProduct, createCustomer };

