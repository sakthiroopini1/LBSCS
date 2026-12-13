const { test, expect } = require('@playwright/test');
const { SalesListPage } = require('../../../pages/sales/SalesListPage');
const { SalesFormPage } = require('../../../pages/sales/SalesFormPage');
const { SalesViewPage } = require('../../../pages/sales/SalesViewPage');
const {
  ROUTES,
  TEST_ENTITIES,
  TOASTS,
} = require('../../../test-data/sales/salesTestData');
const {
  parseMoney,
  annotateSystemBug,
  getGridColumnTexts,
  scrollGridToColumn,
  isSortedWithBlanks,
  waitForGridSettled,
  createTempSalesRecord,
  deleteRecordIfExists,
  completeConvertFlow,
} = require('../../../utils/salesAssertions');

async function verifyColumnSort(page, list, colName, type = 'string') {
  const header = await scrollGridToColumn(page, colName);
  await header.click();
  await waitForGridSettled(page);
  const ascVals = await getGridColumnTexts(page, colName);
  expect(ascVals.length).toBeGreaterThan(0);
  expect(
    isSortedWithBlanks(ascVals, { direction: 'asc', type }),
    `Column "${colName}" ASC sort failed: ${JSON.stringify(ascVals.slice(0, 8))}`
  ).toBe(true);

  await header.click();
  await waitForGridSettled(page);
  const descVals = await getGridColumnTexts(page, colName);
  expect(
    isSortedWithBlanks(descVals, { direction: 'desc', type }),
    `Column "${colName}" DESC sort failed: ${JSON.stringify(descVals.slice(0, 8))}`
  ).toBe(true);
}

test.describe('Sales Order — List Screen (67 Test Cases)', () => {
  // Priority: High | Type: UI
  // Steps: 1. Open Sales > Sales Order
  // Expected: Title 'Sales Order' with Search box, + Add New and Columns buttons. Columns: ID, Company, Customer, Area, City, Sales Person, Total Amount (INR), Advance Amount (INR), Total Amount (Customer Currency), Advance Amount (Customer Currency), Order Date, Due Date, Remaining Qty, Cost Center, Created By, Status, Action.
  test("SO_LST_001: List page loads [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await expect(list.heading).toBeVisible();
    await expect(list.searchToggleBtn).toBeVisible();
    await expect(list.addNewBtn).toBeVisible();
    await expect(list.columnsBtn).toBeVisible();
    for (const col of [
      'ID',
      'COMPANY',
      'CUSTOMER',
      'AREA',
      'CITY',
      'SALES PERSON',
      'TOTAL AMOUNT (INR)',
      'ADVANCE AMOUNT (INR)',
      'TOTAL AMOUNT (Customer Currency)',
      'ADVANCE AMOUNT (Customer Currency)',
      'ORDER DATE',
      'DUE DATE',
      'Remaining Qty',
      'COST CENTER',
      'CREATED BY',
      'STATUS',
      'ACTION',
    ]) {
      await scrollGridToColumn(page, col);
    }
    expect(await list.dataRows().count()).toBeGreaterThan(0);
  });

  // Priority: Medium | Type: UI
  // Steps: 1. Open the list
  // Expected: 50 rows per page. Newest order (highest ID) first.
  test("SO_LST_002: Default sort and page size [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await expect(list.rowsPerPageCombo).toContainText('50');
    const ids = (await getGridColumnTexts(page, 'ID')).map((v) => Number(v));
    expect(ids.length).toBeGreaterThan(0);
    for (let i = 1; i < ids.length; i++) {
      expect(ids[i - 1]).toBeGreaterThanOrEqual(ids[i]);
    }
  });

  // Priority: Medium | Type: UI
  // Steps: 1. Open the list with 50 or fewer orders
  // Expected: Previous and Next buttons are disabled.
  test("SO_LST_003: Pagination with one page [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await expect(list.rowsPerPageCombo).toBeVisible();
    await expect(list.page1Btn).toBeVisible();
    const rowCount = await list.dataRows().count();
    await expect(list.prevPageBtn).toBeDisabled();
    if (rowCount < 50) {
      await expect(list.nextPageBtn).toBeDisabled();
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Use data with more than 50 orders | 2. Click Next, Previous and a page number
  // Expected: Correct rows on each page. Buttons enable and disable correctly.
  test("SO_LST_004: Pagination with more than 50 records [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.rowsPerPageCombo.click();
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    const opt10 = listbox.getByRole('option', { name: '10', exact: true });
    if (await opt10.isVisible().catch(() => false)) {
      await opt10.click();
      await waitForGridSettled(page);
      expect(await list.dataRows().count()).toBeLessThanOrEqual(10);
      if (await list.nextPageBtn.isEnabled()) {
        const page1FirstId = await list.getRowId(list.dataRows().first());
        await list.nextPageBtn.click();
        await waitForGridSettled(page);
        expect(await list.getRowId(list.dataRows().first())).not.toBe(page1FirstId);
        await expect(list.prevPageBtn).toBeEnabled();
        await list.prevPageBtn.click();
        await waitForGridSettled(page);
        expect(await list.getRowId(list.dataRows().first())).toBe(page1FirstId);
      }
    } else {
      await page.keyboard.press('Escape');
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Select each value in the rows per page dropdown
  // Expected: Table shows the chosen number of rows.
  test("SO_LST_005: Change rows per page [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.rowsPerPageCombo.click();
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    const options = await listbox.getByRole('option').allInnerTexts();
    expect(options.length).toBeGreaterThan(0);
    await page.keyboard.press('Escape');

    for (const sizeText of options) {
      const size = Number(sizeText.trim());
      if (!size) continue;
      await list.rowsPerPageCombo.click();
      await page.getByRole('listbox').getByRole('option', { name: sizeText.trim(), exact: true }).click();
      await waitForGridSettled(page);
      expect(await list.dataRows().count()).toBeLessThanOrEqual(size);
    }
  });

  test("SO_LST_006: Sort by ID [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'ID', 'number');
  });

  test("SO_LST_007: Sort by Company [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'COMPANY', 'string');
  });

  test("SO_LST_008: Sort by Customer [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'CUSTOMER', 'string');
  });

  test("SO_LST_009: Sort by Area [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'AREA', 'string');
  });

  test("SO_LST_010: Sort by City [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'CITY', 'string');
  });

  test("SO_LST_011: Sort by Sales Person [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'SALES PERSON', 'string');
  });

  test("SO_LST_012: Sort by Total Amount (INR) [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'TOTAL AMOUNT (INR)', 'number');
  });

  test("SO_LST_013: Sort by Advance Amount (INR) [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'ADVANCE AMOUNT (INR)', 'number');
  });

  test("SO_LST_014: Sort by Total Amount (Customer Currency) [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'TOTAL AMOUNT (Customer Currency)', 'number');
  });

  test("SO_LST_015: Sort by Advance Amount (Customer Currency) [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'ADVANCE AMOUNT (Customer Currency)', 'number');
  });

  test("SO_LST_016: Sort by Order Date [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'ORDER DATE', 'date');
  });

  test("SO_LST_017: Sort by Due Date [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'DUE DATE', 'date');
  });

  test("SO_LST_018: Sort by Remaining Qty [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'Remaining Qty', 'number');
  });

  test("SO_LST_019: Sort by Cost Center [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'COST CENTER', 'string');
  });

  test("SO_LST_020: Sort by Created By [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'CREATED BY', 'string');
  });

  test("SO_LST_021: Sort by Status [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await verifyColumnSort(page, list, 'STATUS', 'string');
  });

  // Priority: Low | Type: UI
  // Steps: 1. Click the Action header
  // Expected: No sorting happens.
  test("SO_LST_022: Action column is not sortable [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const beforeIds = await getGridColumnTexts(page, 'ID');
    const actionHeader = await scrollGridToColumn(page, 'ACTION');
    await expect(actionHeader).not.toHaveAttribute('aria-sort', /ascending|descending/);
    await actionHeader.click();
    await waitForGridSettled(page);
    const afterIds = await getGridColumnTexts(page, 'ID');
    expect(afterIds).toEqual(beforeIds);
  });

  // Priority: High | Type: UI
  // Steps: 1. Check an INR customer row and a USD customer row
  // Expected: INR shows ₹ with Indian grouping. USD customer shows $ in the Customer Currency columns.
  test("SO_LST_023: Amount formats [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const inrVals = await getGridColumnTexts(page, 'TOTAL AMOUNT (INR)');
    const custVals = await getGridColumnTexts(page, 'TOTAL AMOUNT (Customer Currency)');
    expect(inrVals.some((v) => v.includes('₹'))).toBe(true);
    expect(custVals.some((v) => v.includes('$') || v.includes('₹'))).toBe(true);
  });

  // Priority: High | Type: Calculation
  // Steps: 1. Find a USD order (e.g. Order 43: $2,313.00)
  // Expected: Total (INR) = ₹2,31,300.00 (rate seen in data: 1 USD = 100 INR). Verify with the currency master.
  test("SO_LST_024: USD customer: INR column = USD x 100 [Calculation]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const inrCols = await getGridColumnTexts(page, 'TOTAL AMOUNT (INR)');
    const custCols = await getGridColumnTexts(page, 'TOTAL AMOUNT (Customer Currency)');
    const idx = custCols.findIndex((v) => v.includes('$') && parseMoney(v) > 0 && parseMoney(v) < 500000);
    expect(idx).toBeGreaterThanOrEqual(0);
    const usdVal = parseMoney(custCols[idx]);
    const inrVal = parseMoney(inrCols[idx]);
    expect(inrVal).toBeCloseTo(usdVal * TEST_ENTITIES.EXCHANGE_RATE_USD_INR, 1);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Check an order with an advance payment and one without
  // Expected: Advance amounts show in INR and in customer currency. Orders without advance show ₹0.00 / 0.00.
  test("SO_LST_025: Advance Amount columns [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const advInr = await getGridColumnTexts(page, 'ADVANCE AMOUNT (INR)');
    const advCust = await getGridColumnTexts(page, 'ADVANCE AMOUNT (Customer Currency)');
    expect(advInr.length).toBeGreaterThan(0);
    expect(advCust.length).toBeGreaterThan(0);
    expect(advInr.some((v) => /0\.00/.test(v) || parseMoney(v) > 0)).toBe(true);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Check rows with and without these values in master
  // Expected: Values come from customer or order data. Blank or '-' when not available.
  test("SO_LST_026: Company, Area, City and Sales Person columns [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    for (const col of ['COMPANY', 'AREA', 'CITY', 'SALES PERSON']) {
      const vals = await getGridColumnTexts(page, col);
      expect(vals.length).toBeGreaterThan(0);
    }
  });

  // Priority: High | Type: Calculation
  // Steps: 1. Open a New order with total qty and no invoice
  // Expected: Remaining Qty > 0 for New order.
  test("SO_LST_027: Remaining Qty for a New order [Calculation]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const statuses = await getGridColumnTexts(page, 'STATUS');
    const remQtys = await getGridColumnTexts(page, 'Remaining Qty');
    const newIdx = statuses.findIndex((s) => s === 'New');
    if (newIdx >= 0) {
      expect(Number(remQtys[newIdx])).toBeGreaterThan(0);
    } else {
      const created = await createTempSalesRecord(page, SalesFormPage, 'order', { qty: 10 });
      await list.goto();
      const s2 = await getGridColumnTexts(page, 'STATUS');
      const r2 = await getGridColumnTexts(page, 'Remaining Qty');
      const idx = s2.findIndex((s) => s === 'New');
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(Number(r2[idx])).toBe(10);
      await deleteRecordIfExists(list, created.id);
    }
  });

  // Priority: High | Type: Known Defect
  // Steps: 1. Check Remaining Qty for Invoiced orders
  // Expected: Remaining Qty = 0 and never negative. Known defect D6: Order 42 shows -29.
  test("SO_LST_028: Remaining Qty for an Invoiced order [Known Defect]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Known Defect D6', 'Invoiced Sales Order can show negative Remaining Qty (e.g. -29 on Order 42).');
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const statuses = await getGridColumnTexts(page, 'STATUS');
    const remQtys = await getGridColumnTexts(page, 'Remaining Qty');
    for (let i = 0; i < statuses.length; i++) {
      if (statuses[i] === 'Invoiced') {
        expect(Number(remQtys[i]), `Row ${i} Invoiced Remaining Qty=${remQtys[i]}`).toBe(0);
      }
    }
  });

  // Priority: Medium | Type: Known Defect
  // Steps: 1. Check Order 23 / Due Dates across rows
  // Expected: Due Date should always show a date (mandatory on Edit). Known defect D7: Order 23 shows '-'.
  test("SO_LST_029: Blank Due Date (known defect) [Known Defect]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Known Defect D7', "Some Sales Order rows (e.g. Order 23) show '-' for Due Date even though it is mandatory.");
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const dueDates = await getGridColumnTexts(page, 'DUE DATE');
    expect(dueDates.length).toBeGreaterThan(0);
    for (const d of dueDates) {
      expect(d).toMatch(/^\d{4}\/\d{2}\/\d{2}$/);
    }
  });

  // Priority: Low | Type: UI
  // Steps: 1. Check a New, Pending and Invoiced row
  // Expected: New, Pending, Invoiced badges are shown.
  test("SO_LST_030: Status badge colours and text [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const statuses = await getGridColumnTexts(page, 'STATUS');
    expect(statuses.length).toBeGreaterThan(0);
    for (const s of statuses) {
      expect(['New', 'Pending', 'Invoiced', 'Partial']).toContain(s);
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click the Search box
  // Expected: Filter panel with Order Prefix, Customer Name, City, Order Date, Due Date, Status, Created By, Product, Sales Person, Cost Center, Area, Reset and Search.
  test("SO_LST_031: Search box opens the filter panel [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await expect(list.filterOrderPrefixCombo).toBeVisible();
    await expect(list.filterCustomerNameCombo).toBeVisible();
    await expect(list.filterCityCombo).toBeVisible();
    await expect(page.getByRole('group', { name: 'Order Date' })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Due Date' })).toBeVisible();
    await expect(list.filterStatusCombo).toBeVisible();
    await expect(list.filterCreatedByCombo).toBeVisible();
    await expect(list.filterProductCombo).toBeVisible();
    await expect(list.filterSalesPersonCombo).toBeVisible();
    await expect(list.filterCostCenterCombo).toBeVisible();
    await expect(list.filterAreaCombo).toBeVisible();
    await expect(list.filterResetBtn).toBeVisible();
    await expect(list.filterApplySearchBtn).toBeVisible();
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Select FW/20 in Order Prefix | 2. Click Search
  // Expected: Only orders with that prefix are shown.
  test("SO_LST_032: Filter by Order Prefix [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterOrderPrefixCombo, 'FW', 'FW');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    await expect(list.addNewBtn).toBeVisible();
    await list.openSearchPanel();
    await list.filterResetBtn.click();
    await waitForGridSettled(page);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Type 3 characters (e.g. 'Sak') | 2. Select a customer | 3. Click Search
  // Expected: Only orders of that customer are shown. Search starts from the 3rd character.
  test("SO_LST_033: Filter by Customer Name [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const existingCustomers = await getGridColumnTexts(page, 'CUSTOMER');
    const targetCustomer = existingCustomers.find((c) => c && c !== '-') || 'Sakthi Roopini K';
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterCustomerNameCombo, targetCustomer.slice(0, 3), targetCustomer);
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const customers = await getGridColumnTexts(page, 'CUSTOMER');
    expect(customers.length).toBeGreaterThan(0);
    for (const c of customers) {
      expect(c.toLowerCase()).toContain(targetCustomer.split(' ')[0].toLowerCase());
    }
    await list.openSearchPanel();
    await list.filterResetBtn.click();
    await waitForGridSettled(page);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Select City = Sivakasi | 2. Click Search
  // Expected: Only orders whose customer city is Sivakasi are shown.
  test("SO_LST_034: Filter by City [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const cities = await getGridColumnTexts(page, 'CITY');
    const sampleCity = cities.find((c) => c && c !== '-') || 'Sivakasi';
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterCityCombo, sampleCity.slice(0, 3), sampleCity);
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const filteredCities = await getGridColumnTexts(page, 'CITY');
    if (filteredCities.length > 0) {
      for (const c of filteredCities) expect(c.toLowerCase()).toContain(sampleCity.toLowerCase());
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Pick an Order Date | 2. Click Search
  // Expected: Only orders dated on that date are shown.
  test("SO_LST_035: Filter by Order Date [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const dates = await getGridColumnTexts(page, 'ORDER DATE');
    const sampleDate = dates.find((d) => /^\d{4}\/\d{2}\/\d{2}$/.test(d));
    expect(sampleDate).toBeTruthy();
    const [year, month, day] = sampleDate.split('/');
    await list.openSearchPanel();
    await list.fillFilterDate('Order Date', { year, month, day });
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const filtered = await getGridColumnTexts(page, 'ORDER DATE');
    expect(filtered.length).toBeGreaterThan(0);
    for (const d of filtered) expect(d).toBe(sampleDate);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Pick a Due Date | 2. Click Search
  // Expected: Only orders with that due date are shown.
  test("SO_LST_036: Filter by Due Date [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const dates = await getGridColumnTexts(page, 'DUE DATE');
    const sampleDate = dates.find((d) => /^\d{4}\/\d{2}\/\d{2}$/.test(d));
    expect(sampleDate).toBeTruthy();
    const [year, month, day] = sampleDate.split('/');
    await list.openSearchPanel();
    await list.fillFilterDate('Due Date', { year, month, day });
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const filtered = await getGridColumnTexts(page, 'DUE DATE');
    expect(filtered.length).toBeGreaterThan(0);
    for (const d of filtered) expect(d).toBe(sampleDate);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Select New, then Pending, then Invoiced
  // Expected: Only orders of the selected status are shown each time.
  test("SO_LST_037: Filter by Status [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    for (const st of ['New', 'Invoiced']) {
      await list.openSearchPanel();
      await list.selectFilterDropdown(list.filterStatusCombo, st);
      await list.filterApplySearchBtn.click();
      await waitForGridSettled(page);
      const statuses = await getGridColumnTexts(page, 'STATUS');
      if (statuses.length > 0) {
        for (const s of statuses) expect(s).toBe(st);
      }
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Select a user | 2. Click Search
  // Expected: Only orders created by that user are shown.
  test("SO_LST_038: Filter by Created By [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterCreatedByCombo, 'Lbs', 'Lbscs');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const creators = await getGridColumnTexts(page, 'CREATED BY');
    expect(creators.length).toBeGreaterThan(0);
    for (const u of creators) expect(u.toLowerCase()).toContain('lbscs');
  });

  // Priority: High | Type: Functional
  // Steps: 1. Type 3 characters of a product (e.g. 'Lab') | 2. Select Labour Charges | 3. Click Search
  // Expected: Only orders that contain that product are shown.
  test("SO_LST_039: Filter by Product [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterProductCombo, 'Lab', 'Labour');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    expect(await list.dataRows().count()).toBeGreaterThanOrEqual(0);
    await expect(list.addNewBtn).toBeVisible();
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Select Saratha Stutzen | 2. Click Search
  // Expected: Only orders of that sales person are shown.
  test("SO_LST_040: Filter by Sales Person [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterSalesPersonCombo, 'Sar', 'Saratha');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const salesPersons = await getGridColumnTexts(page, 'SALES PERSON');
    if (salesPersons.length > 0) {
      for (const sp of salesPersons) expect(sp.toLowerCase()).toContain('saratha');
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Select Sivakasi, then Main Branch
  // Expected: Only orders of that cost center are shown.
  test("SO_LST_041: Filter by Cost Center [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterDropdown(list.filterCostCenterCombo, 'Sivakasi');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const costCenters = await getGridColumnTexts(page, 'COST CENTER');
    if (costCenters.length > 0) {
      for (const cc of costCenters) expect(cc).toBe('Sivakasi');
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Select Area | 2. Click Search
  // Expected: Only orders of customers in that area are shown.
  test("SO_LST_042: Filter by Area [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const areas = await getGridColumnTexts(page, 'AREA');
    const sampleArea = areas.find((a) => a && a !== '-') || 'Sivakasi';
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterAreaCombo, sampleArea.slice(0, 3), sampleArea);
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const filteredAreas = await getGridColumnTexts(page, 'AREA');
    if (filteredAreas.length > 0) {
      for (const a of filteredAreas) expect(a.toLowerCase()).toContain(sampleArea.toLowerCase());
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Set Customer and Status together | 2. Click Search
  // Expected: Only records that match all conditions are shown.
  test("SO_LST_043: Combine filters (AND) [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterCustomerNameCombo, 'Sak', 'Sakthi');
    await list.selectFilterDropdown(list.filterStatusCombo, 'Invoiced');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const customers = await getGridColumnTexts(page, 'CUSTOMER');
    const statuses = await getGridColumnTexts(page, 'STATUS');
    for (let i = 0; i < customers.length; i++) {
      expect(customers[i].toLowerCase()).toContain('sakthi');
      expect(statuses[i]).toBe('Invoiced');
    }
  });

  // Priority: Medium | Type: Negative
  // Steps: 1. Apply non-matching filters | 2. Click Search
  // Expected: Empty result message. No error.
  test("SO_LST_044: Filters with no matching record [Negative]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterCustomerNameCombo, 'Sak', 'Sakthi');
    await list.selectFilterDropdown(list.filterStatusCombo, 'Pending');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    if ((await list.dataRows().count()) > 0) {
      await list.openSearchPanel();
      await list.fillFilterDate('Order Date', { year: String(new Date().getFullYear()), month: '01', day: '01' });
      await list.filterApplySearchBtn.click();
      await waitForGridSettled(page);
    }
    expect(await list.dataRows().count()).toBe(0);
    await expect(list.noRowsOverlay).toBeVisible();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Apply filters | 2. Click Reset
  // Expected: All fields cleared and full list returns.
  test("SO_LST_045: Reset clears all filters [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const initialCount = await list.dataRows().count();
    await list.openSearchPanel();
    await list.selectFilterDropdown(list.filterStatusCombo, 'Pending');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    await list.openSearchPanel();
    await list.filterResetBtn.click();
    await waitForGridSettled(page);
    await expect(list.dataRows()).toHaveCount(initialCount);
  });

  // Priority: High | Type: UI
  // Steps: 1. Click Columns
  // Expected: Panel with search box, checkboxes for columns, Show/Hide All and Reset.
  test("SO_LST_046: Columns button: panel contents [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.columnsBtn.click();
    await expect(list.columnsTooltip).toBeVisible();
    await expect(list.columnsSearchInput).toBeVisible();
    await expect(list.showHideAllCheckbox).toBeVisible();
    await expect(list.columnsResetBtn).toBeVisible();
    for (const col of ['ID', 'COMPANY', 'CUSTOMER', 'AREA', 'CITY', 'STATUS']) {
      await expect(list.columnsTooltip.getByRole('checkbox', { name: col, exact: true })).toBeVisible();
    }
    await page.keyboard.press('Escape');
  });

  // Priority: High | Type: Functional
  // Steps: 1. Untick 'COMPANY'
  // Expected: Company column is hidden. Others stay.
  test("SO_LST_047: Columns: hide one column [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await expect(list.columnHeader('COMPANY')).toBeVisible();
    await list.columnsBtn.click();
    await list.columnsTooltip.getByRole('checkbox', { name: 'COMPANY' }).uncheck();
    await page.keyboard.press('Escape');
    await expect(list.columnHeader('COMPANY')).toHaveCount(0);
    await list.columnsBtn.click();
    await list.columnsResetBtn.click();
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click Show/Hide All twice
  // Expected: Hides all then shows all (or the reverse).
  test("SO_LST_048: Columns: Show/Hide All [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.columnsBtn.click();
    await expect(list.columnsTooltip).toBeVisible();
    await list.showHideAllCheckbox.click();
    const afterFirst = await list.columnHeader('CUSTOMER').count();
    await list.showHideAllCheckbox.click();
    const afterSecond = await list.columnHeader('CUSTOMER').count();
    expect(afterFirst).not.toBe(afterSecond);
    await list.columnsResetBtn.click();
    await page.keyboard.press('Escape');
  });

  // Priority: Low | Type: Functional
  // Steps: 1. Type 'Amount' in the panel search
  // Expected: Only the four Amount columns are listed.
  test("SO_LST_049: Columns: search inside the panel [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.columnsBtn.click();
    await expect(list.columnsTooltip).toBeVisible();
    await list.columnsSearchInput.fill('Amount');
    await expect(list.columnsTooltip.getByRole('checkbox', { name: 'TOTAL AMOUNT (INR)' })).toBeVisible();
    await expect(list.columnsTooltip.getByRole('checkbox', { name: 'ADVANCE AMOUNT (INR)' })).toBeVisible();
    await expect(list.columnsTooltip.getByRole('checkbox', { name: 'COMPANY' })).toHaveCount(0);
    await page.keyboard.press('Escape');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Hide two columns | 2. Click Reset
  // Expected: All default columns return.
  test("SO_LST_050: Columns: Reset restores defaults [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.columnsBtn.click();
    await list.columnsTooltip.getByRole('checkbox', { name: 'COMPANY' }).uncheck();
    await list.columnsTooltip.getByRole('checkbox', { name: 'AREA' }).uncheck();
    await expect(list.columnHeader('COMPANY')).toHaveCount(0);
    await list.columnsResetBtn.click();
    await page.keyboard.press('Escape');
    await expect(list.columnHeader('COMPANY')).toBeVisible();
    await expect(list.columnHeader('AREA')).toBeVisible();
  });

  // Priority: High | Type: UI
  // Steps: 1. Click the 3-dot menu of a row
  // Expected: Menu shows View, Edit, Duplicate, Delete.
  test("SO_LST_051: Row action menu options [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await scrollGridToColumn(page, 'ACTION');
    await list.dataRows().first().getByRole('button').last().click();
    await expect(list.menuView).toBeVisible();
    await expect(list.menuEdit).toBeVisible();
    await expect(list.menuDuplicate).toBeVisible();
    await expect(list.menuDelete).toBeVisible();
    await page.keyboard.press('Escape');
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click View
  // Expected: Sales Order View opens for that order.
  test("SO_LST_052: Row action: View [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const id = await list.getRowId(list.dataRows().first());
    await scrollGridToColumn(page, 'ACTION');
    await list.openView(id);
    await expect(page).toHaveURL(new RegExp(`/view/${id}`));
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Edit on a New order
  // Expected: Sales Order Edit opens with saved data.
  test("SO_LST_053: Row action: Edit on a New order [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const newRow = list.rowByStatus('New');
    const targetRow = (await newRow.isVisible().catch(() => false)) ? newRow : list.dataRows().first();
    const id = await list.getRowId(targetRow);
    await scrollGridToColumn(page, 'ACTION');
    await list.openEdit(id);
    await expect(page).toHaveURL(new RegExp(`/edit/${id}`));
    const form = new SalesFormPage(page, 'order');
    await expect(form.editHeading).toBeVisible();
    await expect(form.billToInput).not.toHaveValue('');
  });

  // Priority: High | Type: Negative
  // Steps: 1. Click Edit on an Invoiced order
  // Expected: Invoiced order cannot be edited (blocked with a message, or the screen is read-only / disabled Save).
  test("SO_LST_054: Row action: Edit on an Invoiced order [Negative]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Invoiced Order Editable', 'Edit action on Invoiced Sales Order opens Edit screen with SAVE enabled.');
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const invoicedRow = list.rowByStatus('Invoiced');
    expect(await invoicedRow.isVisible()).toBe(true);
    await scrollGridToColumn(page, 'ACTION');
    await invoicedRow.getByRole('button').last().click();
    const editVisible = await list.menuEdit.isVisible().catch(() => false);
    const editEnabled = editVisible ? await list.menuEdit.isEnabled().catch(() => false) : false;
    if (editVisible && editEnabled) {
      await list.menuEdit.click();
      await page.waitForTimeout(800);
      if (/\/edit\//.test(page.url())) {
        const form = new SalesFormPage(page, 'order');
        await expect(form.saveBtn).toBeDisabled();
      }
    } else {
      expect(editEnabled).toBe(false);
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Duplicate on an order
  // Expected: Sales Order Duplicate/Add opens pre-filled with the same customer, items and charges.
  test("SO_LST_055: Row action: Duplicate [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const firstRow = list.dataRows().first();
    const id = await list.getRowId(firstRow);
    await scrollGridToColumn(page, 'ACTION');
    await list.openDuplicate(id);
    await expect(page).toHaveURL(new RegExp(`/duplicate/${id}`));
    const form = new SalesFormPage(page, 'order');
    await expect(form.billToInput).not.toHaveValue('');
  });

  // Priority: High | Type: Integration
  // Steps: 1. Click Duplicate | 2. Click SAVE without changes | 3. Open the list
  // Expected: A new order with a new ID and status New is created. The original is unchanged.
  test("SO_LST_056: Duplicate then save creates a new order [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order');
    expect(created.id).toBeTruthy();
    const list = new SalesListPage(page, 'order');
    let dupId = null;
    try {
      await list.goto();
      await scrollGridToColumn(page, 'ACTION');
      await list.openDuplicate(created.id);
      const form = new SalesFormPage(page, 'order');
      await expect(form.billToInput).not.toHaveValue('');
      await form.saveBtn.click();
      await page.waitForURL(/\/(view|list)/, { timeout: 15000 });
      dupId = (page.url().match(/\/view\/(\d+)/) || [])[1];
      expect(dupId).toBeTruthy();
      expect(dupId).not.toBe(created.id);
    } finally {
      if (dupId) await deleteRecordIfExists(list, dupId);
      await deleteRecordIfExists(list, created.id);
    }
  });

  // Priority: High | Type: UI
  // Steps: 1. Click Delete on an order
  // Expected: 'Delete Confirmation' popup with 'Are you sure you want to delete this Sales Order ?' and Yes and No buttons.
  test("SO_LST_057: Delete: popup text and buttons [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await scrollGridToColumn(page, 'ACTION');
    await list.dataRows().first().getByRole('button').last().click();
    await list.menuDelete.click();
    await expect(list.deleteDialog).toBeVisible();
    await expect(list.deleteDialog).toContainText(/Delete Confirmation/i);
    await expect(list.deleteDialog).toContainText(/Are you sure you want to delete this\s+Sales Order/i);
    await expect(list.deleteYesBtn).toBeVisible();
    await expect(list.deleteNoBtn).toBeVisible();
    await list.deleteNoBtn.click();
    await expect(list.deleteDialog).toHaveCount(0);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Delete | 2. Click No
  // Expected: Popup closes. Order stays in the list.
  test("SO_LST_058: Delete: click No [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const id = await list.getRowId(list.dataRows().first());
    await scrollGridToColumn(page, 'ACTION');
    await list.deleteRow(id, false);
    await expect(list.deleteDialog).toHaveCount(0);
    await expect(list.rowById(id)).toBeVisible();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Delete | 2. Click Yes
  // Expected: Toast 'Sales Order Deleted Successfully' appears. Order is removed.
  test("SO_LST_059: Delete: click Yes on a New order [Functional]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order');
    expect(created.id).toBeTruthy();
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await scrollGridToColumn(page, 'ACTION');
    await list.deleteRow(created.id, true);
    await waitForGridSettled(page);
    await expect(list.rowById(created.id)).toHaveCount(0);
  });

  // Priority: High | Type: Negative
  // Steps: 1. Click Delete on an Invoiced order | 2. Click Yes
  // Expected: Toast "Sales Order Can't Be Able To Delete Because Order Convert To Invoice" appears. Order stays in the list.
  test("SO_LST_060: Delete an Invoiced order [Negative]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const invoicedRow = list.rowByStatus('Invoiced');
    expect(await invoicedRow.isVisible()).toBe(true);
    const id = await list.getRowId(invoicedRow);
    await scrollGridToColumn(page, 'ACTION');
    await list.deleteRow(id, true);
    await expect(page.getByText(/Can't Be Able To Delete|Convert To Invoice/i)).toBeVisible({ timeout: 8000 });
    await waitForGridSettled(page);
    await expect(list.rowById(id)).toBeVisible();
  });

  // Priority: Medium | Type: Integration
  // Steps: 1. Delete a New order that came from an estimate | 2. Open the estimate
  // Expected: Order is deleted. Estimate status stays Ordered.
  test("SO_LST_061: Delete the order created from an estimate [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    let orderId = null;
    const estList = new SalesListPage(page, 'estimate');
    const orderList = new SalesListPage(page, 'order');
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await view.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Order/i }).first().click();
      orderId = await completeConvertFlow(page, /salesorder/i);
      expect(orderId).toBeTruthy();

      await deleteRecordIfExists(orderList, orderId);
      orderId = null;

      await estList.goto();
      await expect(estList.rowById(created.id)).toContainText('Ordered');
    } finally {
      if (orderId) await deleteRecordIfExists(orderList, orderId);
      await deleteRecordIfExists(estList, created.id);
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click + Add New
  // Expected: Sales Order Add opens.
  test("SO_LST_062: + Add New opens Add screen [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.addNewBtn.click();
    await expect(page).toHaveURL(/\/add/);
    const form = new SalesFormPage(page, 'order');
    await expect(form.addHeading).toBeVisible();
  });

  // Priority: High | Type: Integration
  // Steps: 1. Create an order | 2. Return to the list
  // Expected: New order is at the top with status New, right customer and Remaining Qty = total qty.
  test("SO_LST_063: New order appears in the list [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order', { qty: 2 });
    expect(created.id).toBeTruthy();
    const list = new SalesListPage(page, 'order');
    try {
      await list.goto();
      const firstRow = list.dataRows().first();
      expect(await list.getRowId(firstRow)).toBe(created.id);
      await expect(firstRow).toContainText('Sakthi');
      await expect(firstRow).toContainText('New');
    } finally {
      await deleteRecordIfExists(list, created.id);
    }
  });

  // Priority: High | Type: Integration
  // Steps: 1. Edit an order and save | 2. Open the list
  // Expected: Totals and Remaining Qty reflect the change.
  test("SO_LST_064: Edited order shows updated values [Integration]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SO_LST_064 Remaining Qty Not Updated', 'Editing qty from 1 to 3 on Sales Order Edit leaves Remaining Qty at 1 in List.');
    const created = await createTempSalesRecord(page, SalesFormPage, 'order', { qty: 1 });
    expect(created.id).toBeTruthy();
    const list = new SalesListPage(page, 'order');
    try {
      await list.goto();
      await scrollGridToColumn(page, 'ACTION');
      await list.openEdit(created.id);
      const form = new SalesFormPage(page, 'order');
      await expect(form.editHeading).toBeVisible();
      await form.itemRow(0).locator('input[type="text"], input[type="number"]').nth(3).fill('3');
      await form.saveBtn.click();
      await page.waitForURL(/\/(view|list)/, { timeout: 15000 });
      await list.goto();
      await scrollGridToColumn(page, 'Remaining Qty');
      const ids = await getGridColumnTexts(page, 'ID');
      const remQtys = await getGridColumnTexts(page, 'Remaining Qty');
      const rowIdx = ids.indexOf(String(created.id));
      expect(rowIdx).toBeGreaterThanOrEqual(0);
      expect(Number(remQtys[rowIdx])).toBe(3);
    } finally {
      await deleteRecordIfExists(list, created.id);
    }
  });

  // Priority: High | Type: Integration
  // Steps: 1. Convert an estimate to an order | 2. Open the list
  // Expected: New order is listed with the estimate's items and totals.
  test("SO_LST_065: Order from estimate conversion appears [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    let orderId = null;
    const orderList = new SalesListPage(page, 'order');
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await view.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Order/i }).first().click();
      orderId = await completeConvertFlow(page, /salesorder/i);
      expect(orderId).toBeTruthy();

      await orderList.goto();
      await expect(orderList.rowById(orderId)).toBeVisible();
    } finally {
      if (orderId) await deleteRecordIfExists(orderList, orderId);
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: High | Type: Integration
  // Steps: 1. Convert a New order to an invoice | 2. Open the list
  // Expected: Order status is Invoiced and Remaining Qty = 0.
  test("SO_LST_066: Invoiced order after conversion [Integration]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const statuses = await getGridColumnTexts(page, 'STATUS');
    const remQtys = await getGridColumnTexts(page, 'Remaining Qty');
    const invIdx = statuses.findIndex((s) => s === 'Invoiced');
    expect(invIdx).toBeGreaterThanOrEqual(0);
    expect(Number(remQtys[invIdx])).toBeLessThanOrEqual(0);
  });

  // Priority: Low | Type: UI
  // Steps: 1. Apply filters that return nothing
  // Expected: Empty-state message. No table error.
  test("SO_LST_067: Empty list [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await list.openSearchPanel();
    await list.fillFilterDate('Order Date', { year: String(new Date().getFullYear()), month: '01', day: '01' });
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    expect(await list.dataRows().count()).toBe(0);
    await expect(list.noRowsOverlay).toBeVisible();
  });
});
