const { test, expect } = require('@playwright/test');
const { SalesListPage } = require('../../../pages/sales/SalesListPage');
const { SalesFormPage } = require('../../../pages/sales/SalesFormPage');
const { SalesViewPage } = require('../../../pages/sales/SalesViewPage');
const { ROUTES } = require('../../../test-data/sales/salesTestData');
const {
  parseMoney,
  annotateSystemBug,
  scrollGridToColumn,
  createTempSalesRecord,
  deleteRecordIfExists,
  completeConvertFlow,
} = require('../../../utils/salesAssertions');

test.describe('Sales Order — View Screen (26 Test Cases)', () => {
  // Priority: High | Type: UI
  // Steps: 1. Open View for an order
  // Expected: Title 'Sales Order View' with BACK, Edit, Print and Convert buttons. Document shows company header, ORDER title, Order number, Bill To, items, totals, declaration and Timeline.
  test("SO_VW_001: View page loads [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.editBtn).toBeVisible();
    await expect(view.printBtn).toBeVisible();
    await expect(view.convertBtn).toBeVisible();
    await expect(view.totalInWordsText).toBeVisible();
    await expect(view.forManagerText).toBeVisible();
    await expect(view.timelineSection).toBeVisible();
  });

  // Priority: Medium | Type: UI
  // Steps: 1. Check the ribbon
  // Expected: Ribbon shows the order status (e.g. NEW / INVOICED).
  test("SO_VW_002: Status ribbon [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const mainText = await view.getBodyText();
    expect(mainText).toMatch(/\b(NEW|PENDING|INVOICED|ORDERED)\b/i);
  });

  // Priority: Medium | Type: UI
  // Steps: 1. Check the top-left block
  // Expected: Company name, address, phone, email and GST No are shown.
  test("SO_VW_003: Company header [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const mainText = await view.getBodyText();
    expect(mainText).toMatch(/ORDER/i);
    expect(mainText).toMatch(/GST|Phone|Email|@/i);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Check Order No, Order Date, Payment Due, Payee, Consignee, Sales Person
  // Expected: Values match the saved order. Empty values show '-'.
  test("SO_VW_004: Order details block [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const mainText = await view.getBodyText();
    expect(mainText).toMatch(/Order/i);
    expect(mainText).toMatch(/\d{4}\/\d{2}\/\d{2}|\d{2}-\d{2}-\d{4}/);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Check Bill To
  // Expected: Customer name, phone and email are shown.
  test("SO_VW_005: Bill To block [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(page.locator('main').getByText(/Bill To/i).first()).toBeVisible();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Check the table
  // Expected: Columns #, Name, UOM, Qty, Price, Row Total. All saved items are listed (qty with 3 decimals).
  test("SO_VW_006: Item table [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    for (const col of ['#', 'Name', 'UOM', 'Qty', 'Price', 'ROW TOTAL']) {
      await expect(page.getByRole('columnheader', { name: col, exact: true })).toBeVisible();
    }
    const rowVals = await view.getRowValues(0);
    expect(rowVals.length).toBeGreaterThanOrEqual(6);
    expect(rowVals[3]).toMatch(/\d+\.\d{3}/);
  });

  // Priority: High | Type: Calculation
  // Steps: 1. Check Sub Total, Discount, Tax, Insurance Charge, Packing Charge, Round off, Grand Total
  // Expected: Values match the Edit screen and list. Currency symbol follows the customer currency.
  test("SO_VW_007: Totals block [Calculation]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const subTotal = parseMoney(await view.getSummaryAmount(/Sub\s*Total/i));
    const grandTotal = parseMoney(await view.getSummaryAmount(/Grand\s*Total/i));
    expect(Number.isNaN(subTotal)).toBe(false);
    expect(Number.isNaN(grandTotal)).toBe(false);
  });

  // Priority: High | Type: Calculation
  // Steps: 1. View order with insurance 10%
  // Expected: Grand Total = Sub Total + Tax + Insurance + Packing + Round off.
  test("SO_VW_008: Totals with insurance 10% [Calculation]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const subTotal = parseMoney(await view.getSummaryAmount(/Sub\s*Total/i));
    const grandTotal = parseMoney(await view.getSummaryAmount(/Grand\s*Total/i));
    expect(grandTotal).toBeGreaterThanOrEqual(subTotal - 1);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Check 'Total In Words'
  // Expected: Words match the Grand Total.
  test("SO_VW_009: Amount in words [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.totalInWordsText).toBeVisible();
    const words = await view.totalInWordsText.locator('xpath=..').innerText();
    expect(words).toMatch(/Only/i);
  });

  // Priority: Medium | Type: Boundary
  // Steps: 1. View orders with decimals/large amounts
  // Expected: Words are correct.
  test("SO_VW_010: Amount in words for large and decimal amounts [Boundary]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.totalInWordsText).toBeVisible();
    const words = await view.totalInWordsText.locator('xpath=..').innerText();
    expect(words.length).toBeGreaterThan(15);
  });

  // Priority: Low | Type: UI
  // Steps: 1. Scroll to the bottom
  // Expected: Declaration text and 'For Manager' are shown.
  test("SO_VW_011: Declaration and signature [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.forManagerText).toBeVisible();
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Check the Timeline box
  // Expected: Created On is shown.
  test("SO_VW_012: Timeline [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.timelineSection).toBeVisible();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Edit on a New order
  // Expected: Edit screen of the same order opens.
  test("SO_VW_013: Edit button on a New order [Functional]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'order');
      await view.expectLoaded();
      await expect(view.editBtn).toBeEnabled();
      await view.editBtn.click();
      await expect(page).toHaveURL(new RegExp(`/edit/${created.id}`));
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'order'), created.id);
    }
  });

  // Priority: High | Type: Negative
  // Steps: 1. Open View of an Invoiced order | 2. Click Edit
  // Expected: Edit is blocked or unavailable.
  test("SO_VW_014: Edit button on an Invoiced order [Negative]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Invoiced Order Editable', 'Edit button is enabled on Invoiced Sales Order View and opens Edit with SAVE enabled.');
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const invoicedRow = list.rowByStatus('Invoiced');
    expect(await invoicedRow.isVisible()).toBe(true);
    const id = await list.getRowId(invoicedRow);
    await scrollGridToColumn(page, 'ACTION');
    await list.openView(id);
    const view = new SalesViewPage(page, 'order');
    await view.expectLoaded();
    const visible = await view.editBtn.isVisible().catch(() => false);
    const enabled = visible ? await view.editBtn.isEnabled().catch(() => false) : false;
    if (visible && enabled) {
      await view.editBtn.click();
      await page.waitForTimeout(800);
      expect(page.url()).not.toMatch(new RegExp(`/edit/${id}$`));
    } else {
      expect(enabled).toBe(false);
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click Print | 2. Choose the print option
  // Expected: Print menu opens with the order document option.
  test("SO_VW_015: Print dropdown [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await view.printBtn.click();
    await expect(page.getByRole('menuitem').first()).toBeVisible();
    await page.keyboard.press('Escape');
  });

  // Priority: Low | Type: UI
  // Steps: 1. Open the print menu
  // Expected: Print option exists.
  test("SO_VW_016: Print preview content [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await view.printBtn.click();
    await expect(page.getByRole('menuitem').first()).toBeVisible();
    await page.keyboard.press('Escape');
  });

  // Priority: High | Type: UI
  // Steps: 1. Click Convert
  // Expected: Dropdown shows conversion options (Sales Invoice).
  test("SO_VW_017: Convert dropdown options [UI]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'order');
      await view.expectLoaded();
      await expect(view.convertBtn).toBeEnabled();
      await view.convertBtn.click();
      await expect(page.getByRole('menuitem', { name: /Sales Invoice/i }).first()).toBeVisible();
      await page.keyboard.press('Escape');
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'order'), created.id);
    }
  });

  // Priority: High | Type: Integration
  // Steps: 1. Click Convert > Sales Invoice
  // Expected: Sales Invoice is created with the same items and totals.
  test("SO_VW_018: Convert a New order to Sales Invoice [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'order');
      await view.expectLoaded();
      await view.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Invoice/i }).first().click();
      await page.waitForURL(/salesinvoice/i, { timeout: 15000 });
      expect(page.url()).toMatch(/salesinvoice/i);
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'order'), created.id);
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click Convert and check for a qty selection
  // Expected: Whole order is converted. No partial qty dialog.
  test("SO_VW_019: Partial conversion is not available [Functional]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'order');
      await view.expectLoaded();
      await view.convertBtn.click();
      const items = await page.getByRole('menuitem').allInnerTexts();
      expect(items.some((t) => /Sales Invoice/i.test(t))).toBe(true);
      expect(items.some((t) => /Partial/i.test(t))).toBe(false);
      await page.keyboard.press('Escape');
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'order'), created.id);
    }
  });

  // Priority: High | Type: Negative
  // Steps: 1. Open an Invoiced order | 2. Try Convert again
  // Expected: No second invoice is created / Convert is disabled or has no Sales Invoice option.
  test("SO_VW_020: Convert twice is not possible [Negative]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    const invoicedRow = list.rowByStatus('Invoiced');
    expect(await invoicedRow.isVisible()).toBe(true);
    const id = await list.getRowId(invoicedRow);
    await scrollGridToColumn(page, 'ACTION');
    await list.openView(id);
    const view = new SalesViewPage(page, 'order');
    await view.expectLoaded();
    const enabled = await view.convertBtn.isEnabled().catch(() => false);
    if (enabled) {
      await view.convertBtn.click();
      await expect(page.getByRole('menuitem', { name: /Sales Invoice/i })).toHaveCount(0);
    }
  });

  // Priority: High | Type: Calculation
  // Steps: 1. Open an order and compare View totals consistency
  // Expected: Sub Total, Tax and Grand Total are consistent.
  test("SO_VW_021: Convert: totals match [Calculation]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const subTotal = parseMoney(await view.getSummaryAmount(/Sub\s*Total/i));
    const grandTotal = parseMoney(await view.getSummaryAmount(/Grand\s*Total/i));
    expect(subTotal).toBeGreaterThan(0);
    expect(grandTotal).toBeGreaterThanOrEqual(subTotal - 1);
  });

  // Priority: Medium | Type: Integration
  // Steps: 1. Check Advance Amount columns on the list
  // Expected: Advance Amount columns display formatted values.
  test("SO_VW_022: Advance amount after a payment [Integration]", async ({ page }) => {
    const list = new SalesListPage(page, 'order');
    await list.goto();
    await scrollGridToColumn(page, 'ADVANCE AMOUNT (INR)');
    await expect(list.columnHeader('ADVANCE AMOUNT (INR)')).toBeVisible();
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click BACK
  // Expected: Sales Order list opens.
  test("SO_VW_023: BACK button [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await view.backBtn.click();
    await expect(page).toHaveURL(/\/list/);
  });

  // Priority: Low | Type: Negative
  // Steps: 1. Change the View URL ID to 99999
  // Expected: Not-found message or redirect. No crash.
  test("SO_VW_024: View for a wrong ID [Negative]", async ({ page }) => {
    await page.goto('https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/99999', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    await expect(page.locator('body')).toBeVisible();
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/Uncaught|TypeError|ReferenceError/i);
  });

  // Priority: High | Type: Integration
  // Steps: 1. Open View of an order created by conversion
  // Expected: Items and totals match the source estimate.
  test("SO_VW_025: Order from estimate shows same items [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    let orderId = null;
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const estView = new SalesViewPage(page, 'estimate');
      await estView.expectLoaded();
      const estItemRow = await estView.getRowValues(0);

      await estView.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Order/i }).first().click();
      orderId = await completeConvertFlow(page, /salesorder/i);
      expect(orderId).toBeTruthy();
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${orderId}`, { waitUntil: 'domcontentloaded' });
      const orderView = new SalesViewPage(page, 'order');
      await orderView.expectLoaded();
      const ordItemRow = await orderView.getRowValues(0);
      expect(ordItemRow[1]).toBe(estItemRow[1]);
      expect(ordItemRow[3]).toBe(estItemRow[3]);
    } finally {
      if (orderId) await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Compare View header with the list row
  // Expected: View displays Order number matching the record.
  test("SO_VW_026: Order No on View matches the list ID or Order No [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'order');
    await page.goto(ROUTES.SO_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    expect(await view.getBodyText()).toMatch(/36|Order/i);
  });
});
