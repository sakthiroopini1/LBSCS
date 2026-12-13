const { expect } = require('@playwright/test');

/**
 * Parse currency / formatted number strings such as "₹ 1,75,200.00", "$598.00", "$.175200.00"
 */
function parseMoney(text) {
  if (text === null || text === undefined) return NaN;
  const cleaned = String(text)
    .replace(/[₹$,]/g, '')
    .replace(/^\.+/, '')
    .trim();
  const match = cleaned.match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : NaN;
}

/**
 * Compare a rendered monetary string against an expected number.
 */
function expectMoneyClose(actualText, expectedNumber, tolerance = 0.05) {
  const actual = parseMoney(actualText);
  expect(Number.isNaN(actual), `Expected numeric money from "${actualText}"`).toBe(false);
  expect(Math.abs(actual - expectedNumber)).toBeLessThanOrEqual(tolerance);
}

/**
 * Record a confirmed Beta 2.0 System Bug in Playwright annotations so it appears in HTML report.
 */
function annotateSystemBug(testInfo, title, details) {
  if (testInfo && Array.isArray(testInfo.annotations)) {
    testInfo.annotations.push({
      type: 'System Bug',
      description: `${title}: ${details}`,
    });
  }
}

function columnHeaderLocator(page, columnHeaderName) {
  const escaped = String(columnHeaderName).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return page
    .getByRole('columnheader', { name: new RegExp(`^${escaped}(?:\\s|$)`, 'i') })
    .first();
}

/**
 * Scroll MUI DataGrid horizontally until a virtualized column header is in the DOM.
 */
async function scrollGridToColumn(page, columnHeaderName) {
  const header = columnHeaderLocator(page, columnHeaderName);
  if (await header.isVisible().catch(() => false)) return header;

  const scroller = page.locator('.MuiDataGrid-virtualScroller').first();
  if (await scroller.count()) {
    await scroller.evaluate((el) => { el.scrollLeft = 0; });
    for (let x = 0; x <= 2400; x += 400) {
      if (await header.isVisible().catch(() => false)) break;
      await scroller.evaluate((el, left) => { el.scrollLeft = left; }, x);
      await page.waitForTimeout(100);
    }
  }
  await expect(header).toBeVisible();
  return header;
}

/**
 * Read all visible data-row cell texts for a given columnheader name (via aria-colindex).
 */
async function getGridColumnTexts(page, columnHeaderName) {
  const header = await scrollGridToColumn(page, columnHeaderName);
  const colIndex = await header.getAttribute('aria-colindex');
  const rows = page.locator('[role="row"]:not(.MuiDataGrid-rowSkeleton)').filter({
    has: page.locator('[role="gridcell"]'),
  });
  const count = await rows.count();
  const values = [];
  for (let i = 0; i < count; i++) {
    const cell = colIndex
      ? rows.nth(i).locator(`[role="gridcell"][aria-colindex="${colIndex}"]`)
      : rows.nth(i).locator('[role="gridcell"]').first();
    values.push((await cell.innerText()).trim());
  }
  return values;
}

/**
 * Assert array sorting for numeric, date (YYYY/MM/DD), or string values (grouping '-' / blanks).
 */
function isSortedWithBlanks(values, { direction = 'asc', type = 'string' } = {}) {
  const nonEmpty = values.filter((v) => v && v !== '-');
  if (nonEmpty.length <= 1) return true;

  const parseVal = (v) => {
    if (type === 'number') return parseMoney(v);
    if (type === 'date') return v.replace(/\//g, '');
    return v.toLowerCase();
  };

  for (let i = 1; i < nonEmpty.length; i++) {
    const prev = parseVal(nonEmpty[i - 1]);
    const curr = parseVal(nonEmpty[i]);
    if (type === 'number') {
      if (Number.isNaN(prev) || Number.isNaN(curr)) continue;
      if (direction === 'asc' && prev > curr) return false;
      if (direction === 'desc' && prev < curr) return false;
    } else {
      if (direction === 'asc' && prev > curr) return false;
      if (direction === 'desc' && prev < curr) return false;
    }
  }
  return true;
}

/**
 * Wait for any DataGrid skeleton / spinner to finish settling after filter/sort/page actions.
 */
async function waitForGridSettled(page) {
  await page.waitForTimeout(500);
  await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await page.locator('.MuiCircularProgress-root').first().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(400);
  await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
}

/**
 * Create a fresh temporary record (Estimate or Order) via Add UI and return its ID + View URL.
 */
async function createTempSalesRecord(page, SalesFormPage, moduleType, { billToSearch, billToName, itemSearch, itemName, qty = 2, price, notes } = {}) {
  const form = new SalesFormPage(page, moduleType);
  await form.gotoAdd();
  await form.selectAutocomplete(
    form.billToInput,
    billToSearch || (moduleType === 'estimate' ? 'Bal' : 'Sak'),
    billToName || (moduleType === 'estimate' ? 'Balaji' : 'Sakthi Roopini K')
  );
  await form.addItemLine(0, {
    search: itemSearch || 'Lab',
    itemName: itemName || 'Labour Charges (1001)',
    qty,
    price,
  });
  if (notes) {
    await form.customerNotesInput.fill(notes);
  }
  await form.saveBtn.click();
  await page.waitForURL(/\/(view|list)/, { timeout: 15000 }).catch(() => {});
  await waitForGridSettled(page);
  const url = page.url();
  let idMatch = url.match(/\/view\/(\d+)/);
  if (!idMatch && /\/list/.test(url)) {
    const firstId = await page.locator('[role="row"]:not(.MuiDataGrid-rowSkeleton)').filter({ has: page.locator('[role="gridcell"]') }).first().locator('[role="gridcell"]').first().innerText().catch(() => '');
    if (/^\d+$/.test(firstId.trim())) {
      return { id: firstId.trim(), url };
    }
  }
  return { id: idMatch ? idMatch[1] : null, url };
}

/**
 * Wait briefly for any in-flight SAVE validation/redirect to settle before tearing down negative form tests.
 */
async function settleAfterInvalidSave(page, urlRegex = /\/(add|edit)\//) {
  await page.waitForTimeout(800);
  await expect(page).toHaveURL(urlRegex);
}

/**
 * Fill mandatory Bill To + 1 item line so validation/negative tests fail only on the target rule under test.
 */
async function fillMandatoryBaseline(form, moduleType = 'estimate', opts = {}) {
  await form.selectAutocomplete(
    form.billToInput,
    opts.billToSearch || (moduleType === 'estimate' ? 'Bal' : 'Sak'),
    opts.billToName || (moduleType === 'estimate' ? 'Balaji' : 'Sakthi Roopini K')
  );
  await form.addItemLine(0, {
    search: opts.itemSearch || 'Lab',
    itemName: opts.itemName || 'Labour Charges (1001)',
    qty: opts.qty ?? 1,
    price: opts.price,
    discount: opts.discount,
  });
}

/**
 * Assert form summary totals match calculated numbers within tolerance.
 */
async function verifyFormTotalsMatchDOM(form, expected, tolerance = 0.05) {
  if (expected.subTotal !== undefined) {
    expectMoneyClose(await form.getSummaryValue(/Sub\s*Total/i), expected.subTotal, tolerance);
  }
  if (expected.discount !== undefined) {
    expectMoneyClose(await form.getSummaryValue(/^Discount/i), expected.discount, tolerance);
  }
  if (expected.tax !== undefined) {
    expectMoneyClose(await form.getSummaryValue(/^Tax/i), expected.tax, tolerance);
  }
  if (expected.insuranceCharge !== undefined) {
    expectMoneyClose(await form.insuranceChargeInput.inputValue(), expected.insuranceCharge, tolerance);
  }
  if (expected.packingCharge !== undefined) {
    expectMoneyClose(await form.packingChargeInput.inputValue(), expected.packingCharge, tolerance);
  }
  if (expected.grandTotal !== undefined) {
    expectMoneyClose(await form.getGreenGrandTotal(), expected.grandTotal, tolerance);
  }
}

/**
 * Enter invalid values (-5, abc) into a numeric input and assert it is rejected, clamped, or blocked cleanly.
 */
async function verifyNumericRejectsInvalid(inputLocator, saveBtn, urlRegex = /\/(add|edit)\//) {
  await inputLocator.fill('-5');
  const negVal = await inputLocator.inputValue().catch(() => '');
  if (/^-/.test(negVal)) {
    await saveBtn.click();
    await settleAfterInvalidSave(inputLocator.page(), urlRegex);
  }
  await inputLocator.fill('abc').catch(() => {});
  const alphaVal = await inputLocator.inputValue().catch(() => '');
  expect(/[a-z]/i.test(alphaVal)).toBe(false);
}

/**
 * Delete a synthetic record by ID from its List screen to keep live data clean.
 * Safely guards seeded IDs, clears cross-module Redux filter bleed, and tolerates HTTP 400 soft-delete collisions.
 */
async function deleteRecordIfExists(listPage, id) {
  const targetId = String(id || '').trim();
  if (!targetId || targetId === '18' || targetId === '36') return;
  try {
    await listPage.goto();
    await listPage.openSearchPanel();
    if (await listPage.filterIdInput.isVisible().catch(() => false)) {
      await listPage.filterIdInput.fill(targetId);
      await listPage.filterApplySearchBtn.click();
      await waitForGridSettled(listPage.page);
    }

    let row = listPage.rowById(targetId);
    if (!(await row.isVisible({ timeout: 2500 }).catch(() => false))) {
      // Cross-module Redux filter state (e.g. Estimate ID filter bleeding into Sales Order listAll) can hide rows; Reset clears it.
      await listPage.openSearchPanel();
      if (await listPage.filterResetBtn.isVisible().catch(() => false)) {
        await listPage.filterResetBtn.click();
        await waitForGridSettled(listPage.page);
      }
      row = listPage.rowById(targetId);
    }

    if (await row.isVisible({ timeout: 3000 }).catch(() => false)) {
      await listPage.deleteRow(targetId, true);
      await listPage.page.waitForTimeout(500);
    }

    // Clear ID filter before leaving Estimate List so it does not leak into Sales Order List queries.
    if (await listPage.filterIdInput.isVisible().catch(() => false)) {
      const currentVal = await listPage.filterIdInput.inputValue().catch(() => '');
      if (currentVal) {
        await listPage.filterResetBtn.click().catch(() => {});
      }
    }
  } catch {
    // Best-effort cleanup: tolerate backend soft-delete HTTP 400 collisions or detached dialogs in teardown.
  }
}

/**
 * Complete a Convert flow from View -> target module (handles instant conversion or form SAVE).
 */
async function completeConvertFlow(page, targetRegex = /sales(order|invoice)/i) {
  await page.waitForURL(targetRegex, { timeout: 15000 });
  const saveBtn = page.getByRole('button', { name: 'SAVE' });
  const hadSaveBtn = await saveBtn.waitFor({ state: 'visible', timeout: 8000 }).then(() => true).catch(() => false);
  if (hadSaveBtn) {
    const unitInput = page.locator('tbody tr').first().locator('#autocomplete-id');
    if (await unitInput.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false)) {
      if ((await unitInput.inputValue()).trim() === '') {
        await unitInput.click();
        const unitList = page.getByRole('listbox');
        if (await unitList.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false)) {
          await unitList.getByRole('option').first().click();
        }
      }
    }
    await saveBtn.click();
    await page.waitForURL(/\/(view|list)/, { timeout: 15000 });
  }
  await waitForGridSettled(page);
  const url = page.url();
  const idMatch = url.match(/\/view\/(\d+)/);
  if (idMatch) return idMatch[1];
  if (/\/list/.test(url)) {
    const firstId = await page.locator('[role="row"]:not(.MuiDataGrid-rowSkeleton)').filter({ has: page.locator('[role="gridcell"]') }).first().locator('[role="gridcell"]').first().innerText().catch(() => '');
    if (/^\d+$/.test(firstId.trim())) return firstId.trim();
  }
  return null;
}

module.exports = {
  parseMoney,
  expectMoneyClose,
  annotateSystemBug,
  getGridColumnTexts,
  scrollGridToColumn,
  isSortedWithBlanks,
  waitForGridSettled,
  settleAfterInvalidSave,
  fillMandatoryBaseline,
  verifyFormTotalsMatchDOM,
  verifyNumericRejectsInvalid,
  createTempSalesRecord,
  deleteRecordIfExists,
  completeConvertFlow,
};
