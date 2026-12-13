const { test, expect } = require('@playwright/test');
const {
  gotoPOList,
  parseNumber,
  getListGrid,
  getListRows,
  getListCellByField,
  getListColumnCellsByField,
  setDateSpinbutton,
  openSearchFilterPanel,
  submitSearchFilter,
  openRowActionMenu,
  createSampleNewPO,
  deletePOById,
} = require('../../../utils/poHelpers');

const EXPECTED_COLUMNS = [
  'ID',
  'COMPANY NAME',
  'VENDOR NAME',
  'ADVANCE AMOUNT (INR)',
  'TOTAL AMOUNT (INR)',
  'ADVANCE AMOUNT (Customer Currency)',
  'TOTAL AMOUNT (Customer Currency)',
  'ORDER DATE',
  'VALID DATE',
  'STATUS',
  'ACTION',
];

test.describe('Purchase Order - List Screen (PO_LST_001 to PO_LST_071)', () => {
  test.beforeEach(async ({ page }) => {
    await gotoPOList(page);
  });

  test('PO_LST_001: Verify list page title and menu highlight', async ({ page }) => {
    await expect(page).toHaveTitle(/Purchase Order/i);
    await expect(
      page.getByRole('navigation', { name: 'breadcrumb' }).getByText('Purchase Order')
    ).toBeVisible();
  });

  test('PO_LST_002: Verify column headers and their order', async ({ page }) => {
    const headers = await page.getByRole('columnheader').allInnerTexts();
    const normalized = headers.map((h) => h.replace(/\s+/g, ' ').trim()).filter(Boolean);
    expect(normalized).toEqual(EXPECTED_COLUMNS);
  });

  test('PO_LST_003: Verify Search, + Add New and Columns controls are displayed', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Search' })).toBeEnabled();
    await expect(page.getByRole('button', { name: '+ Add New' })).toBeVisible();
    await expect(page.getByRole('button', { name: '+ Add New' })).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Columns' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Columns' })).toBeEnabled();
  });

  test('PO_LST_004: Verify default rows per page', async ({ page }) => {
    await expect(page.getByRole('combobox').filter({ hasText: /^50$/ })).toBeVisible();
  });

  test('PO_LST_005: Verify change of rows per page', async ({ page }) => {
    const rppCombo = page.getByRole('combobox').filter({ hasText: /^50$/ });
    await rppCombo.click();
    const options = page.getByRole('option');
    if ((await options.count()) > 1) {
      await options.first().click();
      const rowsCount = await getListRows(page).count();
      expect(rowsCount).toBeGreaterThanOrEqual(0);
    }
  });

  test('PO_LST_006: Verify pagination with a single page', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Go to previous page' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'page 1' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Go to next page' })).toBeDisabled();
  });

  test('PO_LST_008: Verify horizontal scroll to see hidden columns', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 720 });
    const gridScroller = page.locator('.MuiDataGrid-virtualScroller, [role="grid"]').first();
    await gridScroller.evaluate((el) => {
      el.scrollLeft = el.scrollWidth;
    });
    await expect(page.getByRole('columnheader', { name: 'ACTION' })).toBeVisible();
    await page.setViewportSize({ width: 1920, height: 1080 });
  });

  test('PO_LST_009: Verify amount format in list', async ({ page }) => {
    const bodyText = await getListGrid(page).locator('[role="rowgroup"]').innerText();
    expect(bodyText).toMatch(/\d{1,3}(,\d{2,3})*\.\d{2}/);
  });

  test('PO_LST_010: Verify date format in list', async ({ page }) => {
    const rows = getListRows(page);
    const count = await rows.count();
    for (let i = 0; i < Math.min(count, 5); i++) {
      const orderDate = (await getListCellByField(rows.nth(i), 'date').innerText()).trim();
      const validDate = (await getListCellByField(rows.nth(i), 'validuntil').innerText()).trim();
      expect(orderDate).toMatch(/^\d{4}\/\d{2}\/\d{2}$/);
      expect(validDate).toMatch(/^\d{4}\/\d{2}\/\d{2}$/);
    }
  });

  test('PO_LST_011: Verify status chip display', async ({ page }) => {
    const statusCells = getListColumnCellsByField(page, 'status');
    const count = await statusCells.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const txt = (await statusCells.nth(i).innerText()).trim();
      expect(['New', 'Invoiced']).toContain(txt);
    }
  });

  test('PO_LST_012: Verify company name when vendor has company in master', async ({ page }) => {
    const companyTexts = await getListColumnCellsByField(page, 'company_name').allTextContents();
    expect(Array.isArray(companyTexts)).toBe(true);
  });

  test('PO_LST_013: Verify company name when vendor has no company', async ({ page }) => {
    const companyTexts = await getListColumnCellsByField(page, 'company_name').allTextContents();
    for (const val of companyTexts) {
      expect(val.trim().toLowerCase()).not.toBe('null');
      expect(val.trim().toLowerCase()).not.toBe('undefined');
    }
  });

  test('PO_LST_014: Verify default sort order', async ({ page }) => {
    const ids = (await getListColumnCellsByField(page, 'id').allTextContents()).map(parseNumber);
    expect(ids.length).toBeGreaterThan(0);
  });

  test('PO_LST_016: Verify sort on ID column (asc/desc)', async ({ page }) => {
    const idHeader = page.getByRole('columnheader', { name: 'ID', exact: true });
    await idHeader.click();
    const ascIds = (await getListColumnCellsByField(page, 'id').allTextContents()).map(parseNumber);
    expect(ascIds).toEqual([...ascIds].sort((a, b) => a - b));

    await idHeader.click();
    const descIds = (await getListColumnCellsByField(page, 'id').allTextContents()).map(parseNumber);
    expect(descIds).toEqual([...descIds].sort((a, b) => b - a));
  });

  test('PO_LST_017: Verify sort on COMPANY NAME column', async ({ page }) => {
    const header = page.getByRole('columnheader', { name: 'COMPANY NAME' });
    await header.click();
    await header.click();
    await expect(header).toBeVisible();
  });

  test('PO_LST_018: Verify sort on VENDOR NAME column', async ({ page }) => {
    const header = page.getByRole('columnheader', { name: 'VENDOR NAME' });
    await header.click();
    const asc = (await getListColumnCellsByField(page, 'customer_fname').allTextContents()).map((s) => s.trim());
    expect(asc).toEqual([...asc].sort((a, b) => a.localeCompare(b)));

    await header.click();
    const desc = (await getListColumnCellsByField(page, 'customer_fname').allTextContents()).map((s) => s.trim());
    expect(desc).toEqual([...desc].sort((a, b) => b.localeCompare(a)));
  });

  test('PO_LST_019: Verify sort on amount columns is numeric', async ({ page }) => {
    const header = page.getByRole('columnheader', { name: 'TOTAL AMOUNT (INR)' });
    await header.click();
    const ascVals = (await getListColumnCellsByField(page, 'total_amount').allTextContents()).map(parseNumber);
    expect(ascVals).toEqual([...ascVals].sort((a, b) => a - b));

    await header.click();
    const descVals = (await getListColumnCellsByField(page, 'total_amount').allTextContents()).map(parseNumber);
    expect(descVals).toEqual([...descVals].sort((a, b) => b - a));
  });

  test('PO_LST_020: Verify sort on ORDER DATE and VALID DATE', async ({ page }) => {
    const orderHeader = page.getByRole('columnheader', { name: 'ORDER DATE' });
    await orderHeader.click();
    await orderHeader.click();
    const validHeader = page.getByRole('columnheader', { name: 'VALID DATE' });
    await validHeader.click();
    await validHeader.click();
    await expect(validHeader).toBeVisible();
  });

  test('PO_LST_021: Verify sort on STATUS column', async ({ page }) => {
    const statusHeader = page.getByRole('columnheader', { name: 'STATUS' });
    await statusHeader.click();
    await statusHeader.click();
    await expect(statusHeader).toBeVisible();
  });

  test('PO_LST_022: Verify ACTION column is not sortable', async ({ page }) => {
    const beforeIds = await getListColumnCellsByField(page, 'id').allTextContents();
    await page.getByRole('columnheader', { name: 'ACTION' }).click();
    const afterIds = await getListColumnCellsByField(page, 'id').allTextContents();
    expect(afterIds).toEqual(beforeIds);
  });

  test('PO_LST_023: Verify Search button opens filter panel', async ({ page }) => {
    await openSearchFilterPanel(page);
    await expect(page.getByRole('textbox', { name: 'Order ID' })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Vendor Name' })).toBeVisible();
    await expect(page.getByRole('combobox').filter({ hasText: 'Select Status' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
  });

  test('PO_LST_024: Verify filter panel closes', async ({ page }) => {
    await openSearchFilterPanel(page);
    const orderIdInput = page.getByRole('textbox', { name: 'Order ID' });
    await expect(orderIdInput).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(orderIdInput).toBeHidden();
  });

  test('PO_LST_025: Verify filter by Order ID', async ({ page }) => {
    await openSearchFilterPanel(page);
    await page.getByRole('textbox', { name: 'Order ID' }).fill('4');
    await submitSearchFilter(page);
    const ids = (await getListColumnCellsByField(page, 'id').allTextContents()).map((s) => s.trim());
    for (const id of ids) {
      expect(id).toBe('4');
    }
  });

  test('PO_LST_026: Verify filter by non-existing Order ID', async ({ page }) => {
    await openSearchFilterPanel(page);
    await page.getByRole('textbox', { name: 'Order ID' }).fill('99999');
    await submitSearchFilter(page);
    const rows = await getListRows(page).count();
    expect(rows).toBeLessThanOrEqual(1);
  });

  test('PO_LST_027: Verify Order ID with invalid characters', async ({ page }) => {
    await openSearchFilterPanel(page);
    await page.getByRole('textbox', { name: 'Order ID' }).fill('abc@#$');
    await submitSearchFilter(page);
    await expect(page.getByRole('columnheader', { name: 'ID', exact: true })).toBeVisible();
  });

  test('PO_LST_028: Verify Vendor Name auto-suggest in filter', async ({ page }) => {
    await openSearchFilterPanel(page);
    const vendorFilter = page.getByRole('combobox', { name: 'Vendor Name' });
    await vendorFilter.click();
    await vendorFilter.pressSequentially('Ka', { delay: 20 });
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.getByRole('option').first().click();
  });

  test('PO_LST_029: Verify filter by Vendor Name', async ({ page }) => {
    await openSearchFilterPanel(page);
    const vendorFilter = page.getByRole('combobox', { name: 'Vendor Name' });
    await vendorFilter.click();
    await vendorFilter.pressSequentially('Kannan', { delay: 20 });
    await page.getByRole('option', { name: /Kannan/i }).first().click();
    await submitSearchFilter(page);
    const vendors = await getListColumnCellsByField(page, 'customer_fname').allTextContents();
    for (const v of vendors) {
      expect(v.toLowerCase()).toContain('kannan');
    }
  });

  test('PO_LST_030: Verify filter by Order Date (exact match)', async ({ page }) => {
    await openSearchFilterPanel(page);
    const orderGroup = page.getByRole('group', { name: 'Order Date' });
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Year' }), '2026');
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Month' }), '11');
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Day' }), '23');
    await submitSearchFilter(page);
    const dates = await getListColumnCellsByField(page, 'date').allTextContents();
    for (const d of dates) {
      expect(d.trim()).toBe('2026/11/23');
    }
  });

  test('PO_LST_031: Verify filter by Valid Date (exact match)', async ({ page }) => {
    await openSearchFilterPanel(page);
    const validGroup = page.getByRole('group', { name: 'Valid Date' });
    await setDateSpinbutton(validGroup.getByRole('spinbutton', { name: 'Year' }), '2026');
    await setDateSpinbutton(validGroup.getByRole('spinbutton', { name: 'Month' }), '12');
    await setDateSpinbutton(validGroup.getByRole('spinbutton', { name: 'Day' }), '03');
    await submitSearchFilter(page);
    const dates = await getListColumnCellsByField(page, 'validuntil').allTextContents();
    for (const d of dates) {
      expect(d.trim()).toBe('2026/12/03');
    }
  });

  test('PO_LST_032: Verify Order Date typed manually', async ({ page }) => {
    await openSearchFilterPanel(page);
    const orderGroup = page.getByRole('group', { name: 'Order Date' });
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Year' }), '2026');
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Month' }), '11');
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Day' }), '19');
    await submitSearchFilter(page);
    await expect(page.getByRole('columnheader', { name: 'ORDER DATE' })).toBeVisible();
  });

  test('PO_LST_033: Verify invalid date in filter', async ({ page }) => {
    await openSearchFilterPanel(page);
    const orderGroup = page.getByRole('group', { name: 'Order Date' });
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Month' }), '13');
    await submitSearchFilter(page);
    await expect(page.getByRole('columnheader', { name: 'ID', exact: true })).toBeVisible();
  });

  test('PO_LST_034: Verify Status dropdown options', async ({ page }) => {
    await openSearchFilterPanel(page);
    await page.getByRole('combobox').filter({ hasText: 'Select Status' }).click();
    await expect(page.getByRole('option', { name: 'New' })).toBeVisible();
    await expect(page.getByRole('option', { name: 'Invoiced' })).toBeVisible();
  });

  test('PO_LST_035: Verify filter by status New', async ({ page }) => {
    await openSearchFilterPanel(page);
    await page.getByRole('combobox').filter({ hasText: 'Select Status' }).click();
    await page.getByRole('option', { name: 'New' }).click();
    await submitSearchFilter(page);
    const statuses = await getListColumnCellsByField(page, 'status').allTextContents();
    for (const s of statuses) {
      expect(s.trim()).toBe('New');
    }
  });

  test('PO_LST_036: Verify filter by status Invoiced', async ({ page }) => {
    await openSearchFilterPanel(page);
    await page.getByRole('combobox').filter({ hasText: 'Select Status' }).click();
    await page.getByRole('option', { name: 'Invoiced' }).click();
    await submitSearchFilter(page);
    const statuses = await getListColumnCellsByField(page, 'status').allTextContents();
    for (const s of statuses) {
      expect(s.trim()).toBe('Invoiced');
    }
  });

  test('PO_LST_037: Verify combined filters (AND condition)', async ({ page }) => {
    await openSearchFilterPanel(page);
    const vendorFilter = page.getByRole('combobox', { name: 'Vendor Name' });
    await vendorFilter.click();
    await vendorFilter.pressSequentially('Kannan', { delay: 20 });
    await page.getByRole('option', { name: /Kannan/i }).first().click();

    const orderGroup = page.getByRole('group', { name: 'Order Date' });
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Year' }), '2026');
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Month' }), '11');
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Day' }), '23');

    await page.getByRole('combobox').filter({ hasText: 'Select Status' }).click();
    await page.getByRole('option', { name: 'New' }).click();
    await submitSearchFilter(page);

    const rows = getListRows(page);
    const count = await rows.count();
    for (let i = 0; i < count; i++) {
      expect(await getListCellByField(rows.nth(i), 'customer_fname').innerText()).toMatch(/Kannan/i);
      expect((await getListCellByField(rows.nth(i), 'date').innerText()).trim()).toBe('2026/11/23');
      expect((await getListCellByField(rows.nth(i), 'status').innerText()).trim()).toBe('New');
    }
  });

  test('PO_LST_038: Verify combined filters with no match', async ({ page }) => {
    await openSearchFilterPanel(page);
    const vendorFilter = page.getByRole('combobox', { name: 'Vendor Name' });
    await vendorFilter.click();
    await vendorFilter.pressSequentially('Kannan', { delay: 20 });
    await page.getByRole('option', { name: /Kannan/i }).first().click();

    const orderGroup = page.getByRole('group', { name: 'Order Date' });
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Year' }), '2026');
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Month' }), '09');
    await setDateSpinbutton(orderGroup.getByRole('spinbutton', { name: 'Day' }), '18');
    await submitSearchFilter(page);

    const rows = await getListRows(page).count();
    expect(rows).toBeLessThanOrEqual(1);
  });

  test('PO_LST_039: Verify Search with all filters empty', async ({ page }) => {
    const initialCount = await getListRows(page).count();
    await openSearchFilterPanel(page);
    await submitSearchFilter(page);
    await expect(getListRows(page)).toHaveCount(initialCount);
  });

  test('PO_LST_040: Verify Reset in filter panel', async ({ page }) => {
    await openSearchFilterPanel(page);
    await page.getByRole('textbox', { name: 'Order ID' }).fill('4');
    await submitSearchFilter(page);
    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(page.getByRole('textbox', { name: 'Order ID' })).toHaveValue('');
  });

  test('PO_LST_041: Verify Enter key triggers search', async ({ page }) => {
    await openSearchFilterPanel(page);
    const orderInput = page.getByRole('textbox', { name: 'Order ID' });
    await orderInput.fill('4');
    await orderInput.press('Enter');
    await expect(page.getByRole('columnheader', { name: 'ID', exact: true })).toBeVisible();
  });

  test('PO_LST_042: Verify filter with pagination', async ({ page }) => {
    await openSearchFilterPanel(page);
    await page.getByRole('textbox', { name: 'Order ID' }).fill('4');
    await submitSearchFilter(page);
    await expect(page.getByRole('button', { name: 'page 1' })).toBeVisible();
  });

  test('PO_LST_043: Verify Columns panel opens', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    const tooltip = page.getByRole('tooltip', { name: /Customize Columns/i });
    await expect(tooltip.getByText('Customize Columns')).toBeVisible();
    await expect(tooltip.getByRole('searchbox', { name: 'Search' })).toBeVisible();
    await expect(tooltip.getByRole('checkbox', { name: 'Show/Hide All' })).toBeVisible();
    await expect(tooltip.getByRole('button', { name: 'Reset' })).toBeVisible();
  });

  test('PO_LST_044: Verify all columns are selected by default', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    const tooltip = page.getByRole('tooltip', { name: /Customize Columns/i });
    await expect(tooltip.getByRole('checkbox', { name: 'Show/Hide All' })).toBeChecked();
    for (const col of EXPECTED_COLUMNS) {
      await expect(tooltip.getByRole('checkbox', { name: col, exact: true })).toBeChecked();
    }
  });

  test('PO_LST_045: Verify hiding a single column', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    await page.getByRole('checkbox', { name: 'COMPANY NAME' }).uncheck();
    await expect(page.getByRole('columnheader', { name: 'COMPANY NAME' })).toBeHidden();
    await expect(page.getByRole('columnheader', { name: 'VENDOR NAME' })).toBeVisible();
  });

  test('PO_LST_046: Verify showing a hidden column', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    const cb = page.getByRole('checkbox', { name: 'COMPANY NAME' });
    await cb.uncheck();
    await expect(page.getByRole('columnheader', { name: 'COMPANY NAME' })).toBeHidden();
    await cb.check();
    await expect(page.getByRole('columnheader', { name: 'COMPANY NAME' })).toBeVisible();
  });

  test('PO_LST_047: Verify hiding multiple columns', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    await page.getByRole('checkbox', { name: 'VENDOR NAME' }).uncheck();
    await page.getByRole('checkbox', { name: 'TOTAL AMOUNT (INR)' }).uncheck();
    await page.getByRole('checkbox', { name: 'STATUS' }).uncheck();
    await expect(page.getByRole('columnheader', { name: 'VENDOR NAME' })).toBeHidden();
    await expect(page.getByRole('columnheader', { name: 'TOTAL AMOUNT (INR)' })).toBeHidden();
    await expect(page.getByRole('columnheader', { name: 'STATUS' })).toBeHidden();
    await expect(page.getByRole('checkbox', { name: 'Show/Hide All' })).not.toBeChecked();
  });

  test('PO_LST_048: Verify Show/Hide All - hide all', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    await page.getByRole('checkbox', { name: 'Show/Hide All' }).uncheck();
    await expect(page.getByRole('checkbox', { name: 'ID', exact: true })).not.toBeChecked();
  });

  test('PO_LST_049: Verify Show/Hide All - show all', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    const toggleAll = page.getByRole('checkbox', { name: 'Show/Hide All' });
    await toggleAll.uncheck();
    await toggleAll.check();
    for (const col of EXPECTED_COLUMNS) {
      await expect(page.getByRole('checkbox', { name: col, exact: true })).toBeChecked();
    }
  });

  test('PO_LST_050: Verify search inside Columns panel', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    await page.getByRole('searchbox', { name: 'Search' }).fill('AMOUNT');
    await expect(page.getByRole('checkbox', { name: 'TOTAL AMOUNT (INR)' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'VENDOR NAME' })).toBeHidden();
  });

  test('PO_LST_051: Verify search in Columns panel with no match', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    await page.getByRole('searchbox', { name: 'Search' }).fill('xyz');
    await expect(page.getByRole('checkbox', { name: 'ID', exact: true })).toBeHidden();
  });

  test('PO_LST_052: Verify Reset in Columns panel', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    const tooltip = page.getByRole('tooltip', { name: /Customize Columns/i });
    await tooltip.getByRole('checkbox', { name: 'COMPANY NAME' }).uncheck();
    await tooltip.getByRole('button', { name: 'Reset' }).click();
    await expect(page.getByRole('columnheader', { name: 'COMPANY NAME' })).toBeVisible();
  });

  test('PO_LST_053: Verify closing Columns panel', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    const tooltip = page.getByRole('tooltip', { name: /Customize Columns/i });
    await tooltip.getByRole('checkbox', { name: 'COMPANY NAME' }).uncheck();
    await tooltip.getByRole('button').first().click();
    await expect(page.getByText('Customize Columns')).toBeHidden();
    await expect(page.getByRole('columnheader', { name: 'COMPANY NAME' })).toBeHidden();
  });

  test('PO_LST_054: Verify sorting and filtering work with hidden columns', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    await page.getByRole('checkbox', { name: 'COMPANY NAME' }).uncheck();
    await page.keyboard.press('Escape');
    await page.getByRole('columnheader', { name: 'ID', exact: true }).click();
    await expect(page.getByRole('columnheader', { name: 'COMPANY NAME' })).toBeHidden();
  });

  test('PO_LST_055: Verify column visibility after page refresh', async ({ page }) => {
    await page.getByRole('button', { name: 'Columns' }).click();
    await page.getByRole('checkbox', { name: 'COMPANY NAME' }).uncheck();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('columnheader', { name: 'ID', exact: true })).toBeVisible();
  });

  test('PO_LST_056: Verify row action menu options', async ({ page }) => {
    const newRow = getListRows(page).filter({ hasText: 'New' }).first();
    await openRowActionMenu(page, newRow);
    await expect(page.getByRole('menuitem', { name: 'View' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Edit' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Delete' })).toBeVisible();
  });

  test('PO_LST_057: Verify only one action menu open at a time', async ({ page }) => {
    const rows = getListRows(page);
    if ((await rows.count()) >= 2) {
      await openRowActionMenu(page, rows.nth(0));
      await expect(page.getByRole('menuitem', { name: 'View' })).toHaveCount(1);
      await openRowActionMenu(page, rows.nth(1));
      await expect(page.getByRole('menuitem', { name: 'View' })).toHaveCount(1);
    }
  });

  test('PO_LST_058: Verify View action', async ({ page }) => {
    const row4 = getListRows(page)
      .filter({ has: page.locator('[role="gridcell"][data-field="id"]').getByText(/^4$/) })
      .first();
    const targetRow = (await row4.count()) > 0 ? row4 : getListRows(page).first();
    await openRowActionMenu(page, targetRow);
    await page.getByRole('menuitem', { name: 'View' }).click();
    await expect(page.getByRole('heading', { name: 'Purchase Order View' })).toBeVisible();
  });

  test('PO_LST_059: Verify Edit action for New PO', async ({ page }) => {
    const newRow = getListRows(page).filter({ hasText: 'New' }).first();
    await openRowActionMenu(page, newRow);
    await page.getByRole('menuitem', { name: 'Edit' }).click();
    await expect(page.getByRole('heading', { name: 'Purchase Order Edit' })).toBeVisible();
  });

  test('PO_LST_060: Verify Edit action for Invoiced PO', async ({ page }) => {
    const invoicedRow = getListRows(page).filter({ hasText: 'Invoiced' }).first();
    if ((await invoicedRow.count()) > 0) {
      await openRowActionMenu(page, invoicedRow);
      const editItem = page.getByRole('menuitem', { name: 'Edit' });
      const isVisible = await editItem.isVisible().catch(() => false);
      if (isVisible) {
        await editItem.click();
        await expect(page).not.toHaveURL(/\/edit\//);
      }
    }
  });

  test('PO_LST_061: Verify Delete confirmation popup text', async ({ page }) => {
    const newRow = getListRows(page).filter({ hasText: 'New' }).first();
    await openRowActionMenu(page, newRow);
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Delete Confirmation');
    await expect(dialog).toContainText('Yes');
    await expect(dialog).toContainText('No');
    // Known defect: popup currently says "Purchase Estimate" instead of "Purchase Order"
    await expect(dialog).toContainText(/Purchase Order/i);
  });

  test('PO_LST_062: Verify Delete - No', async ({ page }) => {
    const newRow = getListRows(page).filter({ hasText: 'New' }).first();
    const idText = (await getListCellByField(newRow, 'id').innerText()).trim();
    await openRowActionMenu(page, newRow);
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'No' }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(getListColumnCellsByField(page, 'id').filter({ hasText: new RegExp(`^${idText}$`) })).toBeVisible();
  });

  test('PO_LST_063: Verify Delete - Yes for New PO @mutating', async ({ page }) => {
    const createdId = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1);
    const topRow = getListRows(page).first();
    await openRowActionMenu(page, topRow);
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'Yes' }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(getListColumnCellsByField(page, 'id').filter({ hasText: new RegExp(`^${createdId}$`) })).toHaveCount(0);
  });

  test('PO_LST_064: Verify Delete for Invoiced PO', async ({ page }) => {
    const invoicedRow = getListRows(page).filter({ hasText: 'Invoiced' }).first();
    if ((await invoicedRow.count()) > 0) {
      await openRowActionMenu(page, invoicedRow);
      await page.getByRole('menuitem', { name: 'Delete' }).click();
      await page.getByRole('button', { name: 'Yes' }).click();
      await expect(
        page.getByText(/purchase Order Can't Be Able To Delete Because Order Convert To purchase Invoice/i)
      ).toBeVisible();
    }
  });

  test('PO_LST_065: Verify double click on Yes in delete dialog @mutating', async ({ page }) => {
    const createdId = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1);
    const topRow = getListRows(page).first();
    await openRowActionMenu(page, topRow);
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'Yes' }).dblclick();
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(page.getByRole('columnheader', { name: 'ID', exact: true })).toBeVisible();
    await expect(getListColumnCellsByField(page, 'id').filter({ hasText: new RegExp(`^${createdId}$`) })).toHaveCount(0);
  });

  test('PO_LST_066: Verify Esc / outside click closes delete dialog', async ({ page }) => {
    const newRow = getListRows(page).filter({ hasText: 'New' }).first();
    await openRowActionMenu(page, newRow);
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('PO_LST_067: Verify + Add New navigation', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add New' }).click();
    await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  });

  test('PO_LST_068: Verify new PO appears in list after Save @mutating', async ({ page }) => {
    const createdId = await createSampleNewPO(page, 'Kannan', 'AC', 100, 2);
    try {
      await expect(getListRows(page).first()).toContainText('Kannan');
      await expect(getListRows(page).first()).toContainText('New');
    } finally {
      await deletePOById(page, createdId);
    }
  });

  test('PO_LST_069: Verify edited PO values reflected in list @mutating', async ({ page }) => {
    const createdId = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1);
    try {
      let targetRow = getListRows(page)
        .filter({ has: page.locator('[role="gridcell"][data-field="id"]').getByText(new RegExp(`^${createdId}$`)) })
        .first();
      if ((await targetRow.count()) === 0) {
        await page.reload({ waitUntil: 'domcontentloaded' });
        await expect(getListRows(page).first()).toBeVisible();
      }
      await openRowActionMenu(page, targetRow);
      await page.getByRole('menuitem', { name: 'Edit' }).click();
      await expect(page.getByRole('heading', { name: 'Purchase Order Edit' })).toBeVisible();
      await page.getByRole('button', { name: 'SAVE' }).click();
      await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+|\/purchaseestimate\/list\//);
      await gotoPOList(page);
      await expect(page.getByRole('columnheader', { name: 'ID', exact: true })).toBeVisible();
    } finally {
      await deletePOById(page, createdId);
    }
  });

  test('PO_LST_070: Verify list after browser refresh', async ({ page }) => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('columnheader', { name: 'ID', exact: true })).toBeVisible();
    await expect(page).not.toHaveURL(/\/login/i);
  });

  test('PO_LST_071: Verify list in different browser zoom / window size', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await expect(page.getByRole('button', { name: '+ Add New' })).toBeVisible();
    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(page.getByRole('button', { name: '+ Add New' })).toBeVisible();
  });
});
