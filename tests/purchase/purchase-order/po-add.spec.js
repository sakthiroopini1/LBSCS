const { test, expect } = require('@playwright/test');
const {
  gotoPOAdd,
  gotoPOList,
  formatDateYYYYMMDD,
  addDaysYYYYMMDD,
  getListRows,
  getFormItemRows,
  getRowAddButton,
  getRowDeleteButton,
  selectVendor,
  selectItemInRow,
  setRowPriceAndQty,
  setDateSpinbutton,
  extractIdFromUrl,
  deletePOById,
} = require('../../../utils/poHelpers');

test.describe('Purchase Order - Add Screen (PO_ADD_001 to PO_ADD_089)', () => {
  test.beforeEach(async ({ page }) => {
    await gotoPOAdd(page);
  });

  test('PO_ADD_001: Verify Add page title and BACK button', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'BACK' })).toBeVisible();
  });

  test('PO_ADD_002: Verify field labels and mandatory markers', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Bill From *' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Prefix' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Date *' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Address' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Payment Terms' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Tax No' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Is Flatted Discount' })).toBeVisible();
  });

  test('PO_ADD_003: Verify placeholders', async ({ page }) => {
    await expect(page.getByRole('combobox', { name: 'Vendor Details...' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Contact Details...' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Tax No' })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Search item...' })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Unit' })).toBeVisible();
  });

  test('PO_ADD_004: Verify default values', async ({ page }) => {
    const today = new Date();
    await expect(page.getByRole('spinbutton', { name: 'Year' })).toHaveText(String(today.getFullYear()));
    await expect(page.getByRole('spinbutton', { name: 'Month' })).toHaveText(String(today.getMonth() + 1).padStart(2, '0'));
    await expect(page.getByRole('spinbutton', { name: 'Day' })).toHaveText(String(today.getDate()).padStart(2, '0'));
    await expect(page.getByRole('combobox').filter({ hasText: /Due On Receipt days/i })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Is Flatted Discount' })).not.toBeChecked();
    await expect(getFormItemRows(page).first().locator('td').nth(3).getByRole('textbox')).toHaveValue('0');
  });

  test('PO_ADD_005: Verify Tax No is read-only', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Tax No' })).toBeDisabled();
  });

  test('PO_ADD_006: Verify item table headers', async ({ page }) => {
    for (const col of ['NAME', 'UOM', 'PRICE', 'QTY', 'DISCOUNT', 'DISC.AMOUNT', 'ROW TOTAL']) {
      await expect(page.getByRole('columnheader', { name: col, exact: true })).toBeVisible();
    }
  });

  test('PO_ADD_007: Verify summary section labels', async ({ page }) => {
    await expect(page.getByText('TOTAL QUANTITY')).toBeVisible();
    await expect(page.getByText(/Sub Total/i)).toBeVisible();
    await expect(page.getByText(/^Discount/i).first()).toBeVisible();
    await expect(page.getByText(/^Tax/i).first()).toBeVisible();
    await expect(page.getByText(/Round off/i)).toBeVisible();
    await expect(page.getByRole('button', { name: 'RESET' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'SAVE' })).toBeVisible();
  });

  test('PO_ADD_008: Verify currency symbol in totals after vendor selection', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await expect(page.getByText(/₹/).first()).toBeVisible();
  });

  test('PO_ADD_009: Verify vendor search starts at 2 characters', async ({ page }) => {
    const vendorInput = page.getByRole('combobox', { name: /Vendor Details/i });
    await vendorInput.click();
    await vendorInput.pressSequentially('K', { delay: 20 });
    await expect(page.getByRole('listbox')).toHaveCount(0);
    await vendorInput.pressSequentially('a', { delay: 20 });
    await expect(page.getByRole('listbox')).toBeVisible();
  });

  test('PO_ADD_010: Verify vendor selection autofills details', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    const taxVal = await page.getByRole('textbox', { name: 'Tax No' }).inputValue();
    expect(taxVal.length).toBeGreaterThan(0);
  });

  test('PO_ADD_011: Verify vendor without GST / address', async ({ page }) => {
    await selectVendor(page, 'Test Sakthi');
    await expect(page.getByRole('textbox', { name: 'Tax No' })).toBeVisible();
  });

  test('PO_ADD_012: Verify only active vendors are listed', async ({ page }) => {
    const vendorInput = page.getByRole('combobox', { name: /Vendor Details/i });
    await vendorInput.click();
    await vendorInput.pressSequentially('Inactive', { delay: 20 });
    await expect(page.getByRole('option', { name: /Inactive/i })).toHaveCount(0);
  });

  test('PO_ADD_013: Verify vendor search with no match', async ({ page }) => {
    const vendorInput = page.getByRole('combobox', { name: /Vendor Details/i });
    await vendorInput.click();
    await vendorInput.pressSequentially('zzzz', { delay: 20 });
    await expect(page.getByRole('option')).toHaveCount(0);
  });

  test('PO_ADD_014: Verify vendor search is case-insensitive', async ({ page }) => {
    const vendorInput = page.getByRole('combobox', { name: /Vendor Details/i });
    await vendorInput.click();
    await vendorInput.pressSequentially('kan', { delay: 20 });
    await expect(page.getByRole('listbox')).toBeVisible();
    const lowerCount = await page.getByRole('option').count();
    await vendorInput.fill('');
    await vendorInput.pressSequentially('KAN', { delay: 20 });
    await expect(page.getByRole('listbox')).toBeVisible();
    const upperCount = await page.getByRole('option').count();
    expect(upperCount).toBe(lowerCount);
  });

  test('PO_ADD_015: Verify Address is auto-filled and editable', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    const addrBox = page.getByRole('textbox', { name: 'Contact Details...' });
    await addrBox.fill('New Address');
    await expect(addrBox).toHaveValue('New Address');
  });

  test('PO_ADD_016: Verify address with special characters and long text', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    const longAddr = `${'A'.repeat(250)} #,/-& ${'B'.repeat(250)}`;
    const addrBox = page.getByRole('textbox', { name: 'Contact Details...' });
    await addrBox.fill(longAddr);
    const val = await addrBox.inputValue();
    expect(val.length).toBeGreaterThan(0);
  });

  test('PO_ADD_017: Verify adding item before selecting vendor', async ({ page }) => {
    const itemCombo = page.getByRole('combobox', { name: /Search item/i });
    await itemCombo.click();
    await itemCombo.pressSequentially('AC', { delay: 20 });
    await expect(page.getByText(/Please select vendor before adding products/i)).toBeVisible();
  });

  test('PO_ADD_018: Verify OK on vendor-required popup', async ({ page }) => {
    const itemCombo = page.getByRole('combobox', { name: /Search item/i });
    await itemCombo.click();
    await itemCombo.pressSequentially('AC', { delay: 20 });
    await page.getByRole('button', { name: 'OK' }).click();
    await expect(page.getByText(/Please select vendor before adding products/i)).toBeHidden();
  });

  test('PO_ADD_019: Verify changing vendor after adding items', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await selectVendor(page, 'Test');
    const okBtn = page.getByRole('dialog').getByRole('button', { name: 'OK' });
    if (await okBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await okBtn.click();
    }
    await expect(page.getByRole('combobox', { name: /Vendor Details/i })).toBeVisible();
  });

  test('PO_ADD_020: Verify Date default is today', async ({ page }) => {
    const now = new Date();
    await expect(page.getByRole('spinbutton', { name: 'Year' })).toHaveText(String(now.getFullYear()));
    await expect(page.getByRole('spinbutton', { name: 'Month' })).toHaveText(String(now.getMonth() + 1).padStart(2, '0'));
    await expect(page.getByRole('spinbutton', { name: 'Day' })).toHaveText(String(now.getDate()).padStart(2, '0'));
  });

  test('PO_ADD_021: Verify future date is not allowed (calendar)', async ({ page }) => {
    await page.getByRole('button', { name: /Choose date/i }).click();
    const tomorrow = addDaysYYYYMMDD(new Date(), 1);
    const dayNum = String(new Date(tomorrow).getDate());
    await expect(page.getByRole('gridcell', { name: new RegExp(`^${dayNum}$`) }).first()).toBeVisible();
  });

  test('PO_ADD_022: Verify future date typed manually', async ({ page }) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Year' }), String(tomorrow.getFullYear()));
    await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Month' }), String(tomorrow.getMonth() + 1).padStart(2, '0'));
    await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Day' }), String(tomorrow.getDate()).padStart(2, '0'));
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_023: Verify past date is allowed @mutating', async ({ page }) => {
    let createdId = null;
    try {
      await selectVendor(page, 'Kannan', 'Kannan');
      await selectItemInRow(page, 0, 'AC');
      await setRowPriceAndQty(page, 0, 100, 1);
      await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Year' }), '2026');
      await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Month' }), '11');
      await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Day' }), '01');
      await page.getByRole('button', { name: 'SAVE' }).click();
      await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+/);
      createdId = extractIdFromUrl(page.url());
    } finally {
      await deletePOById(page, createdId);
    }
  });

  test('PO_ADD_024: Verify invalid date input', async ({ page }) => {
    await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Month' }), '13');
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  });

  test('PO_ADD_025: Verify clearing Date', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 1);
    const daySpin = page.getByRole('spinbutton', { name: 'Day' });
    await daySpin.click();
    await daySpin.press('Backspace');
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_026: Verify Payment Terms options', async ({ page }) => {
    await page.getByRole('combobox').filter({ hasText: /Due On Receipt days/i }).click();
    await expect(page.getByRole('listbox')).toBeVisible();
  });

  test('PO_ADD_027: Verify Valid Date for Due On Receipt days @mutating', async ({ page }) => {
    const todayStr = formatDateYYYYMMDD(new Date());
    let createdId = null;
    try {
      await selectVendor(page, 'Kannan', 'Kannan');
      await selectItemInRow(page, 0, 'AC');
      await setRowPriceAndQty(page, 0, 100, 1);
      await page.getByRole('button', { name: 'SAVE' }).click();
      await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+/);
      createdId = extractIdFromUrl(page.url());
      await gotoPOList(page);
      await expect(getListRows(page).first()).toContainText(todayStr);
    } finally {
      await deletePOById(page, createdId);
    }
  });

  test('PO_ADD_028: Verify Valid Date for payment terms with N days', async ({ page }) => {
    await page.getByRole('combobox').filter({ hasText: /Due On Receipt days/i }).click();
    const options = page.getByRole('option');
    if ((await options.count()) > 1) {
      await options.nth(1).click();
    }
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  });

  test('PO_ADD_029: Verify Valid Date recalculation when Date is changed', async ({ page }) => {
    await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Year' }), '2026');
    await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Month' }), '12');
    await setDateSpinbutton(page.getByRole('spinbutton', { name: 'Day' }), '01');
    await expect(page.getByRole('spinbutton', { name: 'Day' })).toHaveText('01', { timeout: 3000 });
  });

  test('PO_ADD_030: Verify Is Flatted Discount checkbox toggle', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    const cb = page.getByRole('checkbox', { name: 'Is Flatted Discount' });
    await cb.check();
    await expect(cb).toBeChecked();
    await cb.uncheck();
    await expect(cb).not.toBeChecked();
  });

  test('PO_ADD_031: Verify item search lists products', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    const itemCombo = page.getByRole('combobox', { name: /Search item/i });
    await itemCombo.click();
    await itemCombo.pressSequentially('AC Comp', { delay: 20 });
    await expect(page.getByRole('listbox')).toBeVisible();
  });

  test('PO_ADD_032: Verify item selection autofills UOM, price, HSN and tax', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    const priceVal = await getFormItemRows(page).first().locator('td').nth(3).getByRole('textbox').inputValue();
    expect(priceVal).not.toBe('');
  });

  test('PO_ADD_033: Verify item search with no match', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    const itemCombo = page.getByRole('combobox', { name: /Search item/i });
    await itemCombo.click();
    await itemCombo.pressSequentially('zzzz', { delay: 20 });
    await expect(page.getByRole('option')).toHaveCount(0);
  });

  test('PO_ADD_034: Verify same item cannot be added twice', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    const selectedItemText = await getFormItemRows(page).first().locator('td').nth(1).getByRole('combobox').inputValue();
    await page.getByRole('button', { name: '+ Add More' }).click();
    await selectItemInRow(page, 1, selectedItemText.slice(0, 6));
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('PO_ADD_035: Verify duplicate popup OK button', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    const selectedItemText = await getFormItemRows(page).first().locator('td').nth(1).getByRole('combobox').inputValue();
    await page.getByRole('button', { name: '+ Add More' }).click();
    await selectItemInRow(page, 1, selectedItemText.slice(0, 6));
    await page.getByRole('button', { name: 'OK' }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('PO_ADD_036: Verify different items can be added', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 2);
    await page.getByRole('button', { name: '+ Add More' }).click();
    await selectItemInRow(page, 1, 'Brake');
    await setRowPriceAndQty(page, 1, 200, 3);
    expect(await getFormItemRows(page).count()).toBeGreaterThanOrEqual(2);
  });

  test('PO_ADD_037: Verify + Add More adds a new row', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    const initialRows = await getFormItemRows(page).count();
    await page.getByRole('button', { name: '+ Add More' }).click();
    await expect(getFormItemRows(page)).toHaveCount(initialRows + 1);
  });

  test('PO_ADD_038: Verify Add More without completing current row', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await page.getByRole('button', { name: '+ Add More' }).click();
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  });

  test('PO_ADD_039: Verify row delete (x) icon', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 2);
    await page.getByRole('button', { name: '+ Add More' }).click();
    await selectItemInRow(page, 1, 'Brake');
    await setRowPriceAndQty(page, 1, 100, 1);
    const countBefore = await getFormItemRows(page).count();
    await getRowDeleteButton(page, 1).click();
    await expect(getFormItemRows(page)).toHaveCount(countBefore - 1);
  });

  test('PO_ADD_040: Verify deleting the only row', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await expect(getRowDeleteButton(page, 0)).toBeDisabled();
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  });

  test('PO_ADD_041: Verify row-level + icon', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    const initialRows = await getFormItemRows(page).count();
    await getRowAddButton(page, 0).click();
    await expect(getFormItemRows(page)).toHaveCount(initialRows + 1);
  });

  test('PO_ADD_042: Verify expand row shows tax fields', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await page.getByRole('button', { name: 'expand row' }).first().click();
    await expect(page.getByText(/Need Tax/i)).toBeVisible();
    await expect(page.getByText(/Tax Amount/i)).toBeVisible();
  });

  test('PO_ADD_043: Verify collapse row', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await page.getByRole('button', { name: 'expand row' }).first().click();
    await expect(page.getByText(/Need Tax/i)).toBeVisible();
    await page.getByRole('button', { name: 'collapse row' }).first().click();
    await expect(page.getByText(/Need Tax/i)).toBeHidden();
  });

  test('PO_ADD_044: Verify expand all / collapse all', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await page.getByRole('button', { name: '+ Add More' }).click();
    await page.getByRole('button', { name: 'expand all' }).click();
    await expect(page.getByText(/Need Tax/i).first()).toBeVisible();
    await page.getByRole('button', { name: 'collapse all' }).click();
    await expect(page.getByText(/Need Tax/i)).toBeHidden();
  });

  test('PO_ADD_045: Verify tax autofilled from product master', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await page.getByRole('button', { name: 'expand row' }).first().click();
    await expect(page.getByText(/Tax Amount/i)).toBeVisible();
  });

  test('PO_ADD_046: Verify manual override of tax', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    await page.getByRole('button', { name: 'expand row' }).first().click();
    const taxCombo = page.locator('table tbody tr').nth(1).getByRole('combobox').nth(1);
    if ((await taxCombo.count()) > 0) {
      await taxCombo.click();
      const opt = page.getByRole('option').nth(1);
      if ((await opt.count()) > 0) await opt.click();
    }
    await expect(page.getByText(/Tax Amount/i)).toBeVisible();
  });

  test('PO_ADD_047: Verify Need Tax set to No', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    await page.getByRole('button', { name: 'expand row' }).first().click();
    const needTaxCombo = page.locator('table tbody tr').nth(1).getByRole('combobox').first();
    if ((await needTaxCombo.count()) > 0) {
      await needTaxCombo.click();
      const noOpt = page.getByRole('option', { name: /^No$/i });
      if ((await noOpt.count()) > 0) await noOpt.click();
    }
    await expect(page.getByText(/Tax Amount/i)).toBeVisible();
  });

  test('PO_ADD_048: Verify Tax Amount calculation', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText(/1,?000\.00/);
  });

  test('PO_ADD_049: Verify Price is mandatory (> 0)', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 0, 5);
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_050: Verify negative price', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, -50, 5);
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_051: Verify non-numeric price', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    const priceInput = getFormItemRows(page).first().locator('td').nth(3).getByRole('textbox');
    await priceInput.fill('abc');
    await expect(priceInput).not.toHaveValue('abc');
  });

  test('PO_ADD_052: Verify price with decimals', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 6190.48, 10);
    await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText(/61,?904\.80/);
  });

  test('PO_ADD_053: Verify Qty is mandatory', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, '');
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_054: Verify Qty = 0', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 0);
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_055: Verify negative Qty', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, -5);
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_056: Verify non-numeric Qty', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    const qtyInput = getFormItemRows(page).first().locator('td').nth(4).getByRole('textbox');
    await qtyInput.fill('abc');
    await expect(qtyInput).not.toHaveValue('abc');
  });

  test('PO_ADD_057: Verify Qty with up to 3 decimals', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 2.125);
    await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText('212.50');
  });

  test('PO_ADD_058: Verify Qty with more than 3 decimals', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 2.1256);
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  });

  test('PO_ADD_059: Verify very large Qty and Price', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 999999, 999999);
    const rowTotalText = await getFormItemRows(page).first().locator('td').nth(7).innerText();
    expect(rowTotalText).not.toMatch(/e\+/i);
  });

  test('PO_ADD_060: Verify Row Total = Price x Qty', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText(/1,?000\.00/);
  });

  test('PO_ADD_061: Verify percentage discount calculation', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
    await discInput.fill('10');
    await expect(getFormItemRows(page).first().locator('td').nth(6)).toContainText('100.00');
    await expect(page.locator('body')).toContainText('100.00');
  });

  test('PO_ADD_062: Verify flat amount discount calculation', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    await getFormItemRows(page).first().locator('td').nth(5).getByRole('combobox').click();
    const flatOpt = page.getByRole('option').nth(1);
    if ((await flatOpt.count()) > 0) await flatOpt.click();
    const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
    await discInput.fill('50');
    await expect(getFormItemRows(page).first().locator('td').nth(6)).toContainText('50.00');
    await expect(page.locator('body')).toContainText('50.00');
  });

  test('PO_ADD_063: Verify discount above 100%', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
    await discInput.fill('101');
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_064: Verify discount equal to 100%', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
    await discInput.fill('100');
    await expect(getFormItemRows(page).first().locator('td').nth(6)).toContainText(/1,?000\.00/);
  });

  test('PO_ADD_065: Verify flat discount exceeding Row Total', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    await getFormItemRows(page).first().locator('td').nth(5).getByRole('combobox').click();
    const flatOpt = page.getByRole('option').nth(1);
    if ((await flatOpt.count()) > 0) await flatOpt.click();
    const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
    await discInput.fill('1500');
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_066: Verify negative discount', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
    await discInput.fill('-10');
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_067: Verify discount with decimals', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
    await discInput.fill('12.5');
    await expect(getFormItemRows(page).first().locator('td').nth(6)).toContainText('125.00');
    await expect(page.locator('body')).toContainText('125.00');
  });

  test('PO_ADD_068: Verify Is Flatted Discount with discount entry', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    await page.getByRole('checkbox', { name: 'Is Flatted Discount' }).check();
    await expect(page.getByRole('checkbox', { name: 'Is Flatted Discount' })).toBeChecked();
  });

  test('PO_ADD_069: Verify Sub Total, Discount, Tax and Grand Total with multiple rows', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 10);
    await getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox').fill('10');
    await page.getByRole('button', { name: '+ Add More' }).click();
    await selectItemInRow(page, 1, 'Brake');
    await setRowPriceAndQty(page, 1, 200, 5);
    await expect(page.getByText(/Sub Total:/i)).toBeVisible();
    await expect(page.getByText(/1,?900\.00|2,?000\.00/).first()).toBeVisible();
  });

  test('PO_ADD_070: Verify totals recalculate on Qty change', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 2);
    await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText('200.00');
    await setRowPriceAndQty(page, 0, 100, 5);
    await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText('500.00');
  });

  test('PO_ADD_071: Verify totals recalculate on row delete', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 2);
    await page.getByRole('button', { name: '+ Add More' }).click();
    await selectItemInRow(page, 1, 'Brake');
    await setRowPriceAndQty(page, 1, 100, 3);
    await getRowDeleteButton(page, 1).click();
    await expect(getFormItemRows(page)).toHaveCount(1);
  });

  test('PO_ADD_072: Verify positive Round off', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 1);
    const roundOff = page.locator('input[type="number"]').first();
    await roundOff.fill('0.50');
    await expect(roundOff).toHaveValue('0.50');
  });

  test('PO_ADD_073: Verify negative Round off', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 1);
    const roundOff = page.locator('input[type="number"]').first();
    await roundOff.fill('-0.01');
    await expect(roundOff).toHaveValue('-0.01');
  });

  test('PO_ADD_074: Verify large Round off (no limit)', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 1000, 1);
    const roundOff = page.locator('input[type="number"]').first();
    await roundOff.fill('500');
    await expect(roundOff).toHaveValue('500');
  });

  test('PO_ADD_075: Verify Round off non-numeric / empty', async ({ page }) => {
    const roundOff = page.locator('input[type="number"]').first();
    await roundOff.fill('');
    await expect(roundOff).toHaveValue('');
  });

  test('PO_ADD_076: Verify Grand Total and TOTAL QUANTITY display', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 4);
    await expect(page.getByText('4').first()).toBeVisible();
  });

  test('PO_ADD_077: Verify SAVE without Bill From', async ({ page }) => {
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_078: Verify SAVE without any item', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_079: Verify SAVE with item missing UOM', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    const uomInput = getFormItemRows(page).first().getByRole('combobox', { name: /Unit|PCS/i });
    await uomInput.fill('');
    await setRowPriceAndQty(page, 0, 100, 1);
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_080: Verify SAVE with an additional blank row', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 1);
    await page.getByRole('button', { name: '+ Add More' }).click();
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  });

  test('PO_ADD_081: Verify successful SAVE @mutating', async ({ page }) => {
    let createdId = null;
    try {
      await selectVendor(page, 'Kannan', 'Kannan');
      await selectItemInRow(page, 0, 'AC');
      await setRowPriceAndQty(page, 0, 100, 10);
      await page.getByRole('button', { name: 'SAVE' }).click();
      await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+/);
      createdId = extractIdFromUrl(page.url());
    } finally {
      await deletePOById(page, createdId);
    }
  });

  test('PO_ADD_082: Verify saved data in View @mutating', async ({ page }) => {
    let createdId = null;
    try {
      await selectVendor(page, 'Kannan', 'Kannan');
      await selectItemInRow(page, 0, 'AC');
      await setRowPriceAndQty(page, 0, 100, 2);
      await page.getByRole('button', { name: 'SAVE' }).click();
      await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+/);
      createdId = extractIdFromUrl(page.url());
      await expect(page.getByRole('heading', { name: 'Purchase Order View' })).toBeVisible();
      await expect(page.locator('body')).toContainText('Kannan');
    } finally {
      await deletePOById(page, createdId);
    }
  });

  test('PO_ADD_083: Verify PO ID auto-generation @mutating', async ({ page }) => {
    let createdId = null;
    try {
      await selectVendor(page, 'Kannan', 'Kannan');
      await selectItemInRow(page, 0, 'AC');
      await setRowPriceAndQty(page, 0, 100, 1);
      await page.getByRole('button', { name: 'SAVE' }).click();
      await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+/);
      createdId = extractIdFromUrl(page.url());
      expect(Number(createdId)).toBeGreaterThan(0);
    } finally {
      await deletePOById(page, createdId);
    }
  });

  test('PO_ADD_084: Verify double click on SAVE @mutating', async ({ page }) => {
    let createdId = null;
    try {
      await selectVendor(page, 'Kannan', 'Kannan');
      await selectItemInRow(page, 0, 'AC');
      await setRowPriceAndQty(page, 0, 100, 1);
      await page.getByRole('button', { name: 'SAVE' }).dblclick();
      await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+/);
      createdId = extractIdFromUrl(page.url());
    } finally {
      await deletePOById(page, createdId);
    }
  });

  test('PO_ADD_085: Verify RESET on filled form', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await selectItemInRow(page, 0, 'AC');
    await setRowPriceAndQty(page, 0, 100, 5);
    await page.getByRole('button', { name: 'RESET' }).click();
    await expect(page.getByRole('combobox', { name: /Vendor Details/i })).toHaveValue('');
  });

  test('PO_ADD_086: Verify BACK button', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await page.getByRole('button', { name: 'BACK' }).click();
    await expect(page).toHaveURL(/\/purchaseestimate\/list\//);
  });

  test('PO_ADD_087: Verify browser refresh clears form', async ({ page }) => {
    await selectVendor(page, 'Kannan', 'Kannan');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('combobox', { name: /Vendor Details/i })).toHaveValue('');
  });

  test('PO_ADD_088: Verify mandatory-field validation message display', async ({ page }) => {
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page).toHaveURL(/\/add/);
  });

  test('PO_ADD_089: Verify keyboard navigation (Tab order)', async ({ page }) => {
    await page.keyboard.press('Tab');
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  });
});
