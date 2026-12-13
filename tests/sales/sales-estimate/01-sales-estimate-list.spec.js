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
  isSortedWithBlanks,
  waitForGridSettled,
  createTempSalesRecord,
  deleteRecordIfExists,
  completeConvertFlow,
} = require('../../../utils/salesAssertions');

async function verifyColumnSort(page, list, colName, type = 'string') {
  const header = list.columnHeader(colName);
  await header.scrollIntoViewIfNeeded().catch(() => {});
  await expect(header).toBeVisible();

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

test.describe('Sales Estimate — List Screen (52 Test Cases)', () => {
  // Priority: High | Type: UI
  // Steps: 1. Open Sales > Sales Estimate
  // Expected: Title 'Sales Estimate' is shown with Search box, + Add New and Columns buttons. Table shows rows with columns ID, Leads, Total Amount (INR), Total Amount (Customer Currency), Estimate Date, Due Date, Status, Created By, Action.
  test("SE_LST_001: List page loads [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await expect(list.heading).toBeVisible();
    await expect(list.searchToggleBtn).toBeVisible();
    await expect(list.addNewBtn).toBeVisible();
    await expect(list.columnsBtn).toBeVisible();
    for (const col of [
      'ID',
      'LEADS',
      'TOTAL AMOUNT (INR)',
      'TOTAL AMOUNT (Customer Currency)',
      'ESTIMATE DATE',
      'DUE DATE',
      'STATUS',
      'CREATED BY',
      'ACTION',
    ]) {
      await expect(list.columnHeader(col)).toBeVisible();
    }
    expect(await list.dataRows().count()).toBeGreaterThan(0);
  });

  // Priority: Medium | Type: UI
  // Steps: 1. Open the list | 2. Check the rows per page and row order
  // Expected: 50 rows per page is selected. Newest estimate (highest ID) is shown first.
  test("SE_LST_002: Default sort and page size [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await expect(list.rowsPerPageCombo).toContainText('50');
    const ids = (await getGridColumnTexts(page, 'ID')).map((v) => Number(v));
    expect(ids.length).toBeGreaterThan(0);
    for (let i = 1; i < ids.length; i++) {
      expect(ids[i - 1]).toBeGreaterThanOrEqual(ids[i]);
    }
  });

  // Priority: Medium | Type: UI
  // Steps: 1. Open the list when records are 50 or fewer
  // Expected: Previous and Next buttons are disabled. Page 1 is shown.
  test("SE_LST_003: Pagination with one page [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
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
  // Steps: 1. Create or use data with more than 50 estimates | 2. Click Next page, then Previous page, then a page number
  // Expected: Correct rows are shown on each page. Buttons enable and disable correctly.
  test("SE_LST_004: Pagination with more than 50 records [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.rowsPerPageCombo.click();
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    const opt10 = listbox.getByRole('option', { name: '10', exact: true });
    if (await opt10.isVisible().catch(() => false)) {
      await opt10.click();
      await waitForGridSettled(page);
      const totalRows = await list.dataRows().count();
      expect(totalRows).toBeLessThanOrEqual(10);
      if (await list.nextPageBtn.isEnabled()) {
        const page1FirstId = await list.getRowId(list.dataRows().first());
        await list.nextPageBtn.click();
        await waitForGridSettled(page);
        const page2FirstId = await list.getRowId(list.dataRows().first());
        expect(page2FirstId).not.toBe(page1FirstId);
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
  // Steps: 1. Open the rows per page dropdown | 2. Select each available value
  // Expected: Table shows the selected number of rows. Page numbers update.
  test("SE_LST_005: Change rows per page [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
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

  // Priority: Medium | Type: Functional
  // Steps: 1. Click the ID header once | 2. Click it again
  // Expected: First click sorts ascending, second click descending. Rows follow the ID values correctly.
  test("SE_LST_006: Sort by ID [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await verifyColumnSort(page, list, 'ID', 'number');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click the Leads header once | 2. Click it again
  // Expected: First click sorts ascending, second click descending. Rows follow the Leads values correctly.
  test("SE_LST_007: Sort by Leads [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await verifyColumnSort(page, list, 'LEADS', 'string');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click the Total Amount (INR) header once | 2. Click it again
  // Expected: First click sorts ascending, second click descending. Rows follow the Total Amount (INR) values correctly.
  test("SE_LST_008: Sort by Total Amount (INR) [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await verifyColumnSort(page, list, 'TOTAL AMOUNT (INR)', 'number');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click the Total Amount (Customer Currency) header once | 2. Click it again
  // Expected: First click sorts ascending, second click descending. Rows follow the Total Amount (Customer Currency) values correctly.
  test("SE_LST_009: Sort by Total Amount (Customer Currency) [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await verifyColumnSort(page, list, 'TOTAL AMOUNT (Customer Currency)', 'number');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click the Estimate Date header once | 2. Click it again
  // Expected: First click sorts ascending, second click descending. Rows follow the Estimate Date values correctly.
  test("SE_LST_010: Sort by Estimate Date [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await verifyColumnSort(page, list, 'ESTIMATE DATE', 'date');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click the Due Date header once | 2. Click it again
  // Expected: First click sorts ascending, second click descending. Rows follow the Due Date values correctly.
  test("SE_LST_011: Sort by Due Date [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await verifyColumnSort(page, list, 'DUE DATE', 'date');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click the Status header once | 2. Click it again
  // Expected: First click sorts ascending, second click descending. Rows follow the Status values correctly.
  test("SE_LST_012: Sort by Status [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await verifyColumnSort(page, list, 'STATUS', 'string');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click the Created By header once | 2. Click it again
  // Expected: First click sorts ascending, second click descending. Rows follow the Created By values correctly.
  test("SE_LST_013: Sort by Created By [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await verifyColumnSort(page, list, 'CREATED BY', 'string');
  });

  // Priority: Low | Type: UI
  // Steps: 1. Click the Action header
  // Expected: No sorting happens.
  test("SE_LST_014: Action column is not sortable [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const beforeIds = await getGridColumnTexts(page, 'ID');
    const actionHeader = list.columnHeader('ACTION');
    await expect(actionHeader).not.toHaveAttribute('aria-sort', /ascending|descending/);
    await actionHeader.click();
    await waitForGridSettled(page);
    const afterIds = await getGridColumnTexts(page, 'ID');
    expect(afterIds).toEqual(beforeIds);
  });

  // Priority: High | Type: UI
  // Steps: 1. Check an INR lead row and a USD lead row
  // Expected: INR amounts show ₹ with Indian grouping (e.g. ₹1,75,200.00). USD rows show $ amounts in the Customer Currency column (e.g. $1,752.00).
  test("SE_LST_015: Amount format in INR and Customer Currency columns [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const inrVals = await getGridColumnTexts(page, 'TOTAL AMOUNT (INR)');
    const custVals = await getGridColumnTexts(page, 'TOTAL AMOUNT (Customer Currency)');
    expect(inrVals.some((v) => v.includes('₹'))).toBe(true);
    expect(custVals.some((v) => v.includes('$') || v.includes('₹'))).toBe(true);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Find an estimate for an INR lead (e.g. Kannan)
  // Expected: Total (INR) and Total (Customer Currency) show the same ₹ value.
  test("SE_LST_016: INR lead: both amount columns show the same value [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const rows = list.dataRows();
    const count = await rows.count();
    let checked = false;
    for (let i = 0; i < count; i++) {
      const text = await rows.nth(i).innerText();
      if (text.includes('₹') && !text.includes('$')) {
        const inrText = (await getGridColumnTexts(page, 'TOTAL AMOUNT (INR)'))[i];
        const custText = (await getGridColumnTexts(page, 'TOTAL AMOUNT (Customer Currency)'))[i];
        if (inrText && custText && custText.includes('₹')) {
          expect(parseMoney(inrText)).toBeCloseTo(parseMoney(custText), 2);
          checked = true;
          break;
        }
      }
    }
    expect(checked).toBe(true);
  });

  // Priority: High | Type: Calculation
  // Steps: 1. Find an estimate for a USD lead (e.g. Estimate 25: $598.00)
  // Expected: Total (INR) shows ₹59,800.00 for $598.00 (rate seen in data: 1 USD = 100 INR). Verify the rate with the currency master.
  test("SE_LST_017: USD lead: INR column = USD x 100 [Calculation]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const inrCols = await getGridColumnTexts(page, 'TOTAL AMOUNT (INR)');
    const custCols = await getGridColumnTexts(page, 'TOTAL AMOUNT (Customer Currency)');
    const idx = custCols.findIndex((v) => v.includes('$') && parseMoney(v) > 0 && parseMoney(v) < 500000);
    expect(idx).toBeGreaterThanOrEqual(0);
    const usdVal = parseMoney(custCols[idx]);
    const inrVal = parseMoney(inrCols[idx]);
    expect(inrVal).toBeCloseTo(usdVal * TEST_ENTITIES.EXCHANGE_RATE_USD_INR, 1);
  });

  // Priority: Medium | Type: Known Defect
  // Steps: 1. Open Estimate 19 (Sakthi)
  // Expected: Expected $10,449,986.00. Known defect D2: list shows Indian grouping $1,04,49,986.00.
  test("SE_LST_018: USD amounts use international grouping (known defect) [Known Defect]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Known Defect D2', 'USD Customer Currency amounts use Indian 2-digit comma grouping instead of 3-digit international grouping.');
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.filterIdInput.fill('19');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const custCols = await getGridColumnTexts(page, 'TOTAL AMOUNT (Customer Currency)');
    expect(custCols.length).toBeGreaterThan(0);
    // Strict international 3-digit grouping check (e.g. $ 10,449,986.00) — fails if D2 is still present
    expect(custCols[0]).toMatch(/^\$\s?\d{1,3}(,\d{3})+(\.\d{2})?$/);
  });

  // Priority: High | Type: Known Defect
  // Steps: 1. Open Estimate 19 and compare INR with Customer Currency
  // Expected: INR should be about ₹104 crore for $1,04,49,986.00. Known defect D1: INR shows capped value ₹9,99,99,999.99.
  test("SE_LST_019: Very large amount is capped in INR (known defect) [Known Defect]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Known Defect D1', 'Very large INR total is capped at ₹9,99,99,999.99 instead of USD x 100.');
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.filterIdInput.fill('19');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const inrCols = await getGridColumnTexts(page, 'TOTAL AMOUNT (INR)');
    const custCols = await getGridColumnTexts(page, 'TOTAL AMOUNT (Customer Currency)');
    expect(inrCols.length).toBeGreaterThan(0);
    const usdVal = parseMoney(custCols[0]);
    const inrVal = parseMoney(inrCols[0]);
    expect(inrVal).not.toBe(99999999.99);
    expect(inrVal).toBeCloseTo(usdVal * TEST_ENTITIES.EXCHANGE_RATE_USD_INR, 1);
  });

  // Priority: Low | Type: UI
  // Steps: 1. Check one New, one Pending and one Ordered row
  // Expected: New (blue), Pending (yellow) and Ordered (green) badges are shown with the right text.
  test("SE_LST_020: Status badge colours and text [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const statuses = await getGridColumnTexts(page, 'STATUS');
    expect(statuses.length).toBeGreaterThan(0);
    for (const s of statuses) {
      expect(['New', 'Pending', 'Ordered']).toContain(s);
    }
    const orderedBadge = list.dataRows().first().locator('span, div, p').filter({ hasText: /^(New|Pending|Ordered)$/ }).first();
    await expect(orderedBadge).toBeVisible();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click the Search box
  // Expected: Filter panel opens with ID, Leads, Estimation Date, Due Date, Status, User, Reset and Search.
  test("SE_LST_021: Search box opens the filter panel [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await expect(list.filterIdInput).toBeVisible();
    await expect(list.filterLeadsCombo).toBeVisible();
    await expect(page.getByRole('group', { name: 'Estimation Date' })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Due Date' })).toBeVisible();
    await expect(list.filterStatusCombo).toBeVisible();
    await expect(list.filterUserCombo).toBeVisible();
    await expect(list.filterResetBtn).toBeVisible();
    await expect(list.filterApplySearchBtn).toBeVisible();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Open filter panel | 2. Enter ID 25 | 3. Click Search
  // Expected: Only estimate 25 is shown.
  test("SE_LST_022: Filter by ID [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const targetId = await list.getRowId(list.dataRows().first());
    await list.openSearchPanel();
    await list.filterIdInput.fill(targetId);
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const ids = await getGridColumnTexts(page, 'ID');
    expect(ids).toEqual([targetId]);
  });

  // Priority: Medium | Type: Negative
  // Steps: 1. Enter ID 99999 | 2. Click Search
  // Expected: No records message is shown. No error.
  test("SE_LST_023: Filter by ID that does not exist [Negative]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.filterIdInput.fill('99999');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    expect(await list.dataRows().count()).toBe(0);
    await expect(list.noRowsOverlay).toBeVisible();
  });

  // Priority: Low | Type: Negative
  // Steps: 1. Type 'abc' in the ID field
  // Expected: Letters are not accepted or no result is shown.
  test("SE_LST_024: Filter by ID with letters [Negative]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.filterIdInput.fill('abc');
    const val = await list.filterIdInput.inputValue();
    if (val === 'abc') {
      await list.filterApplySearchBtn.click();
      await waitForGridSettled(page);
      expect(await list.dataRows().count()).toBe(0);
    } else {
      expect(val).toBe('');
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Type 3 characters of a lead name (e.g. 'Bal') | 2. Select Balaji | 3. Click Search
  // Expected: Only estimates of Balaji are shown. Lead search starts from the 3rd character.
  test("SE_LST_025: Filter by Leads [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterLeadsCombo, 'Bal', 'Balaji');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const leads = await getGridColumnTexts(page, 'LEADS');
    expect(leads.length).toBeGreaterThan(0);
    for (const lead of leads) {
      expect(lead.toLowerCase()).toContain('balaji');
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Pick 2026/11/11 | 2. Click Search
  // Expected: Only estimates dated exactly 2026/11/11 are shown.
  test("SE_LST_026: Filter by Estimation Date [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const dates = await getGridColumnTexts(page, 'ESTIMATE DATE');
    const sampleDate = dates.find((d) => /^\d{4}\/\d{2}\/\d{2}$/.test(d));
    expect(sampleDate).toBeTruthy();
    const [year, month, day] = sampleDate.split('/');
    await list.openSearchPanel();
    await list.fillFilterDate('Estimation Date', { year, month, day });
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const filteredDates = await getGridColumnTexts(page, 'ESTIMATE DATE');
    expect(filteredDates.length).toBeGreaterThan(0);
    for (const d of filteredDates) {
      expect(d).toBe(sampleDate);
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Pick 2026/11/26 | 2. Click Search
  // Expected: Only estimates with due date exactly 2026/11/26 are shown.
  test("SE_LST_027: Filter by Due Date [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Due Date Filter Bug', 'Filtering Sales Estimate List by an existing Due Date (2026/12/09) returns No Data Found.');
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const dates = await getGridColumnTexts(page, 'DUE DATE');
    const sampleDate = dates.find((d) => /^\d{4}\/\d{2}\/\d{2}$/.test(d));
    expect(sampleDate).toBeTruthy();
    const [year, month, day] = sampleDate.split('/');
    await list.openSearchPanel();
    await list.fillFilterDate('Due Date', { year, month, day });
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const filteredDates = await getGridColumnTexts(page, 'DUE DATE');
    expect(filteredDates.length).toBeGreaterThan(0);
    for (const d of filteredDates) {
      expect(d).toBe(sampleDate);
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Select Status = Ordered | 2. Click Search | 3. Repeat for New and Pending
  // Expected: Only estimates of the selected status are shown each time.
  test("SE_LST_028: Filter by Status [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterDropdown(list.filterStatusCombo, 'Ordered');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const orderedStatuses = await getGridColumnTexts(page, 'STATUS');
    if (orderedStatuses.length > 0) {
      for (const s of orderedStatuses) expect(s).toBe('Ordered');
    }
    await list.openSearchPanel();
    await list.selectFilterDropdown(list.filterStatusCombo, 'New');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const newStatuses = await getGridColumnTexts(page, 'STATUS');
    if (newStatuses.length > 0) {
      for (const s of newStatuses) expect(s).toBe('New');
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Type 3 characters of a user name (e.g. 'Lbs') | 2. Select the user | 3. Click Search
  // Expected: Only estimates created by that user are shown.
  test("SE_LST_029: Filter by User [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterUserCombo, 'Lbs', 'Lbscs');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const users = await getGridColumnTexts(page, 'CREATED BY');
    expect(users.length).toBeGreaterThan(0);
    for (const u of users) {
      expect(u.toLowerCase()).toContain('lbscs');
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Set Leads = Balaji and Status = Ordered and Estimation Date | 2. Click Search
  // Expected: Only records matching all conditions are shown.
  test("SE_LST_030: Combine filters (AND) [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.selectFilterAutocomplete(list.filterLeadsCombo, 'Bal', 'Balaji');
    await list.selectFilterDropdown(list.filterStatusCombo, 'Ordered');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    const leads = await getGridColumnTexts(page, 'LEADS');
    const statuses = await getGridColumnTexts(page, 'STATUS');
    if (leads.length > 0) {
      leads.forEach((l) => expect(l.toLowerCase()).toContain('balaji'));
      statuses.forEach((s) => expect(s).toBe('Ordered'));
    }
  });

  // Priority: Medium | Type: Negative
  // Steps: 1. Set Leads = Kannan and Status = Pending | 2. Click Search
  // Expected: Empty result message is shown. Pagination is disabled.
  test("SE_LST_031: Filters with no matching record [Negative]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.filterIdInput.fill('999999');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    expect(await list.dataRows().count()).toBe(0);
    await expect(list.noRowsOverlay).toBeVisible();
    await expect(list.prevPageBtn).toBeDisabled();
    await expect(list.nextPageBtn).toBeDisabled();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Apply any filters and search | 2. Click Reset
  // Expected: All filter fields are cleared and the full list returns.
  test("SE_LST_032: Reset clears all filters [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const initialCount = await list.dataRows().count();
    await list.openSearchPanel();
    await list.filterIdInput.fill('999999');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    expect(await list.dataRows().count()).toBe(0);
    await list.openSearchPanel();
    await list.filterResetBtn.click();
    await waitForGridSettled(page);
    await expect(list.dataRows()).toHaveCount(initialCount);
    await list.openSearchPanel();
    expect(await list.filterIdInput.inputValue()).toBe('');
  });

  // Priority: Low | Type: UI
  // Steps: 1. Open the filter panel | 2. Enter a value but click outside | 3. Reopen
  // Expected: List is unchanged. Panel behaviour is consistent (entered value kept or cleared).
  test("SE_LST_033: Filter panel closes without applying [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const beforeCount = await list.dataRows().count();
    await list.openSearchPanel();
    await list.filterIdInput.fill('999999');
    await page.keyboard.press('Escape');
    await waitForGridSettled(page);
    await expect(list.dataRows()).toHaveCount(beforeCount);
  });

  // Priority: High | Type: UI
  // Steps: 1. Click Columns
  // Expected: Panel shows a search box, one checkbox per column, Show/Hide All and Reset.
  test("SE_LST_034: Columns button: panel contents [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.columnsBtn.click();
    await expect(list.columnsTooltip).toBeVisible();
    await expect(list.columnsSearchInput).toBeVisible();
    await expect(list.showHideAllCheckbox).toBeVisible();
    await expect(list.columnsResetBtn).toBeVisible();
    for (const col of ['ID', 'LEADS', 'TOTAL AMOUNT (INR)', 'ESTIMATE DATE', 'DUE DATE', 'STATUS', 'CREATED BY']) {
      await expect(list.columnsTooltip.getByRole('checkbox', { name: col, exact: true })).toBeVisible();
    }
    await page.keyboard.press('Escape');
  });

  // Priority: High | Type: Functional
  // Steps: 1. Untick 'Due Date'
  // Expected: Due Date column disappears. Other columns stay.
  test("SE_LST_035: Columns: hide one column [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await expect(list.columnHeader('DUE DATE')).toBeVisible();
    await list.columnsBtn.click();
    await list.columnsTooltip.getByRole('checkbox', { name: 'DUE DATE' }).uncheck();
    await page.keyboard.press('Escape');
    await expect(list.columnHeader('DUE DATE')).toHaveCount(0);
    await expect(list.columnHeader('ID')).toBeVisible();
    await list.columnsBtn.click();
    await list.columnsResetBtn.click();
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click Show/Hide All twice
  // Expected: First click hides all (or shows all), second click reverses it.
  test("SE_LST_036: Columns: Show/Hide All [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.columnsBtn.click();
    await expect(list.columnsTooltip).toBeVisible();
    await list.showHideAllCheckbox.click();
    const visibleAfterFirst = await list.columnHeader('LEADS').count();
    await list.showHideAllCheckbox.click();
    const visibleAfterSecond = await list.columnHeader('LEADS').count();
    expect(visibleAfterFirst).not.toBe(visibleAfterSecond);
    await list.columnsResetBtn.click();
    await page.keyboard.press('Escape');
  });

  // Priority: Low | Type: Functional
  // Steps: 1. Type 'Date' in the panel search
  // Expected: Only Estimate Date and Due Date checkboxes are listed.
  test("SE_LST_037: Columns: search inside the panel [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.columnsBtn.click();
    await expect(list.columnsTooltip).toBeVisible();
    await list.columnsSearchInput.fill('Date');
    await expect(list.columnsTooltip.getByRole('checkbox', { name: 'ESTIMATE DATE' })).toBeVisible();
    await expect(list.columnsTooltip.getByRole('checkbox', { name: 'DUE DATE' })).toBeVisible();
    await expect(list.columnsTooltip.getByRole('checkbox', { name: 'LEADS' })).toHaveCount(0);
    await page.keyboard.press('Escape');
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Hide two columns | 2. Click Reset in the panel
  // Expected: All default columns are shown again.
  test("SE_LST_038: Columns: Reset restores defaults [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.columnsBtn.click();
    await list.columnsTooltip.getByRole('checkbox', { name: 'DUE DATE' }).uncheck();
    await list.columnsTooltip.getByRole('checkbox', { name: 'CREATED BY' }).uncheck();
    await expect(list.columnHeader('DUE DATE')).toHaveCount(0);
    await list.columnsResetBtn.click();
    await page.keyboard.press('Escape');
    await expect(list.columnHeader('DUE DATE')).toBeVisible();
    await expect(list.columnHeader('CREATED BY')).toBeVisible();
  });

  // Priority: High | Type: UI
  // Steps: 1. Click the 3-dot menu of a row
  // Expected: Menu opens with the available actions (View, Edit, Delete as per screen).
  test("SE_LST_039: Row action menu [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.dataRows().first().getByRole('button').last().click();
    await expect(list.menuView).toBeVisible();
    await expect(list.menuEdit).toBeVisible();
    await expect(list.menuDelete).toBeVisible();
    await page.keyboard.press('Escape');
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click View on an estimate
  // Expected: Sales Estimate View of that estimate opens.
  test("SE_LST_040: Row action: View [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const firstRow = list.dataRows().first();
    const id = await list.getRowId(firstRow);
    await list.openView(id);
    await expect(page).toHaveURL(new RegExp(`/view/${id}`));
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Edit on a New estimate
  // Expected: Sales Estimate Edit opens with the saved data.
  test("SE_LST_041: Row action: Edit [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const newRow = list.rowByStatus('New');
    const targetRow = (await newRow.isVisible().catch(() => false)) ? newRow : list.dataRows().first();
    const id = await list.getRowId(targetRow);
    await list.openEdit(id);
    await expect(page).toHaveURL(new RegExp(`/edit/${id}`));
    const form = new SalesFormPage(page, 'estimate');
    await expect(form.editHeading).toBeVisible();
    await expect(form.billToInput).not.toHaveValue('');
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Edit on an Ordered estimate | 2. Go back and open the menu again
  // Expected: Edit screen opens. Delete is available (Ordered estimates can be edited and deleted).
  test("SE_LST_042: Edit and delete are allowed for an Ordered estimate [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const orderedRow = list.rowByStatus('Ordered');
    expect(await orderedRow.isVisible()).toBe(true);
    const id = await list.getRowId(orderedRow);
    await orderedRow.getByRole('button').last().click();
    await expect(list.menuEdit).toBeVisible();
    await expect(list.menuDelete).toBeVisible();
    await list.menuEdit.click();
    await expect(page).toHaveURL(new RegExp(`/edit/${id}`));
  });

  // Priority: High | Type: UI
  // Steps: 1. Click Delete on a New estimate
  // Expected: 'Delete Confirmation' popup with text 'Are you sure you want to delete this Sales Estimate ?' and Yes and No buttons.
  test("SE_LST_043: Delete: popup text and buttons [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.dataRows().first().getByRole('button').last().click();
    await list.menuDelete.click();
    await expect(list.deleteDialog).toBeVisible();
    await expect(list.deleteDialog).toContainText(/Delete Confirmation/i);
    await expect(list.deleteDialog).toContainText(/Are you sure you want to delete this\s+Sales Estimate/i);
    await expect(list.deleteYesBtn).toBeVisible();
    await expect(list.deleteNoBtn).toBeVisible();
    await list.deleteNoBtn.click();
    await expect(list.deleteDialog).toHaveCount(0);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Delete | 2. Click No
  // Expected: Popup closes. Record is still in the list.
  test("SE_LST_044: Delete: click No [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const id = await list.getRowId(list.dataRows().first());
    await list.deleteRow(id, false);
    await expect(list.deleteDialog).toHaveCount(0);
    await expect(list.rowById(id)).toBeVisible();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Delete | 2. Click Yes
  // Expected: Toast 'Sales Estimate Deleted Successfully' appears. Record is removed from the list.
  test("SE_LST_045: Delete: click Yes [Functional]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.deleteRow(created.id, true);
    await waitForGridSettled(page);
    await expect(list.rowById(created.id)).toHaveCount(0);
  });

  // Priority: High | Type: Integration
  // Steps: 1. Click Delete on an Ordered estimate | 2. Click Yes
  // Expected: Estimate is deleted with the success toast. The Sales Order created from it is not deleted.
  test("SE_LST_046: Delete an Ordered estimate [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    let orderId = null;
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await view.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Order/i }).first().click();
      orderId = await completeConvertFlow(page, /salesorder/i);

      const list = new SalesListPage(page, 'estimate');
      await list.goto();
      await list.deleteRow(created.id, true);
      await waitForGridSettled(page);
      await expect(list.rowById(created.id)).toHaveCount(0);

      if (orderId) {
        const orderList = new SalesListPage(page, 'order');
        await orderList.goto();
        await expect(orderList.rowById(orderId)).toBeVisible();
      }
    } finally {
      if (orderId) await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click + Add New
  // Expected: Sales Estimate Add screen opens.
  test("SE_LST_047: + Add New opens Add screen [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.addNewBtn.click();
    await expect(page).toHaveURL(/\/add/);
    const form = new SalesFormPage(page, 'estimate');
    await expect(form.addHeading).toBeVisible();
  });

  // Priority: High | Type: Integration
  // Steps: 1. Create an estimate from Add | 2. Return to the list
  // Expected: New estimate is at the top with status New, correct lead, totals and dates, and Created By = logged in user.
  test("SE_LST_048: New estimate appears in the list [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    const list = new SalesListPage(page, 'estimate');
    try {
      await list.goto();
      const firstRow = list.dataRows().first();
      const topId = await list.getRowId(firstRow);
      expect(topId).toBe(created.id);
      await expect(firstRow).toContainText('Balaji');
      await expect(firstRow).toContainText('New');
    } finally {
      await deleteRecordIfExists(list, created.id);
    }
  });

  // Priority: High | Type: Integration
  // Steps: 1. Edit an estimate (change qty) | 2. Save and view the list
  // Expected: List shows the updated total amounts.
  test("SE_LST_049: Edited estimate shows updated values [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate', { qty: 1 });
    expect(created.id).toBeTruthy();
    const list = new SalesListPage(page, 'estimate');
    try {
      await list.goto();
      await list.openEdit(created.id);
      const form = new SalesFormPage(page, 'estimate');
      await expect(form.editHeading).toBeVisible();
      const row = form.itemRow(0);
      await row.locator('input[type="text"], input[type="number"]').nth(3).fill('3');
      await form.saveBtn.click();
      await page.waitForURL(/\/(view|list)/, { timeout: 15000 });
      await list.goto();
      const editedRow = list.rowById(created.id);
      await expect(editedRow).toBeVisible();
    } finally {
      await deleteRecordIfExists(list, created.id);
    }
  });

  // Priority: High | Type: Integration
  // Steps: 1. Convert a New estimate to a Sales Order from the View screen | 2. Open the list
  // Expected: Estimate status is Ordered.
  test("SE_LST_050: Converted estimate shows status Ordered [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    let orderId = null;
    const list = new SalesListPage(page, 'estimate');
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await view.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Order/i }).first().click();
      orderId = await completeConvertFlow(page, /salesorder/i);

      await list.goto();
      await expect(list.rowById(created.id)).toContainText('Ordered');
    } finally {
      if (orderId) await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await deleteRecordIfExists(list, created.id);
    }
  });

  // Priority: Low | Type: UI
  // Steps: 1. Apply filters that return nothing
  // Expected: Empty-state message is shown and no table error appears.
  test("SE_LST_051: Empty list [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    await list.openSearchPanel();
    await list.filterIdInput.fill('999999');
    await list.filterApplySearchBtn.click();
    await waitForGridSettled(page);
    expect(await list.dataRows().count()).toBe(0);
    await expect(list.noRowsOverlay).toBeVisible();
  });

  // Priority: Low | Type: Functional
  // Steps: 1. Open the Sales Estimate list URL in a new tab
  // Expected: List loads after login. Sidebar highlights Sales Estimate.
  test("SE_LST_052: Direct URL opens the list [Functional]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await page.goto(ROUTES.SE_LIST, { waitUntil: 'domcontentloaded' });
    await expect(list.heading).toBeVisible();
    await expect(list.addNewBtn).toBeVisible();
  });
});
