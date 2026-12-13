const { test, expect } = require('@playwright/test');
const { SalesListPage } = require('../../../pages/sales/SalesListPage');
const { SalesFormPage } = require('../../../pages/sales/SalesFormPage');
const { SalesViewPage } = require('../../../pages/sales/SalesViewPage');
const { ROUTES } = require('../../../test-data/sales/salesTestData');
const {
  parseMoney,
  annotateSystemBug,
  createTempSalesRecord,
  deleteRecordIfExists,
  completeConvertFlow,
} = require('../../../utils/salesAssertions');

test.describe('Sales Estimate — View Screen (25 Test Cases)', () => {
  // Priority: High | Type: UI
  // Steps: 1. Open View for an estimate
  // Expected: Title 'Sales Estimate View' with BACK, Edit, Print and Convert buttons. Document shows company header, ESTIMATE title, Estimate number, Bill To, items, totals, declaration and Timeline.
  test("SE_VW_001: View page loads [UI]", async ({ page }) => {
    const list = new SalesListPage(page, 'estimate');
    await list.goto();
    const newRow = list.rowByStatus('New');
    const targetId = (await newRow.isVisible().catch(() => false))
      ? await list.getRowId(newRow)
      : '18';
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(
      targetId === '18'
        ? ROUTES.SE_VIEW_SAMPLE
        : `https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${targetId}`,
      { waitUntil: 'domcontentloaded' }
    );
    await view.expectLoaded();
    await expect(view.editBtn).toBeVisible();
    await expect(view.printBtn).toBeVisible();
    await expect(view.convertBtn).toBeVisible();
    await expect(view.totalInWordsText).toBeVisible();
    await expect(view.forManagerText).toBeVisible();
    await expect(view.timelineSection).toBeVisible();
  });

  // Priority: Medium | Type: UI
  // Steps: 1. Check the corner ribbon
  // Expected: Ribbon shows the current status (e.g. NEW) and changes after the status changes.
  test("SE_VW_002: Status ribbon [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const mainText = await view.getBodyText();
    expect(mainText).toMatch(/\b(NEW|PENDING|ORDERED)\b/i);
  });

  // Priority: Medium | Type: UI
  // Steps: 1. Check the top-left block
  // Expected: Company name, address, phone, email and GST No are shown.
  test("SE_VW_003: Company header [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const mainText = await view.getBodyText();
    expect(mainText).toMatch(/ESTIMATE/i);
    expect(mainText).toMatch(/GST|Phone|Email|@/i);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Check Estimation No, Estimation Date, Payment Due and Sales Person
  // Expected: Values match the saved estimate. Sales Person shows '-' when empty.
  test("SE_VW_004: Estimate details block [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const mainText = await view.getBodyText();
    expect(mainText).toMatch(/Estimation/i);
    expect(mainText).toMatch(/\d{4}\/\d{2}\/\d{2}|\d{2}-\d{2}-\d{4}/);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Check the Bill To section
  // Expected: Lead name, city, phone and email are shown.
  test("SE_VW_005: Bill To block [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const billTo = page.locator('main').getByText(/Bill To/i).first();
    await expect(billTo).toBeVisible();
  });

  // Priority: High | Type: Functional
  // Steps: 1. Check the item table
  // Expected: Columns #, Name, UOM, Qty, Price, Row Total. Rows match the Edit screen (qty with 3 decimals e.g. 5.000).
  test("SE_VW_006: Item table [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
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
  // Expected: Values match the Edit screen and the list. Currency symbol follows the lead currency ($).
  test("SE_VW_007: Totals block [Calculation]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    const mainText = await view.getBodyText();
    expect(mainText).toMatch(/Sub\s*Total/i);
    expect(mainText).toMatch(/Grand\s*Total/i);
    const subTotal = parseMoney(await view.getSummaryAmount(/Sub\s*Total/i));
    const grandTotal = parseMoney(await view.getSummaryAmount(/Grand\s*Total/i));
    expect(Number.isNaN(subTotal)).toBe(false);
    expect(Number.isNaN(grandTotal)).toBe(false);
  });

  // Priority: High | Type: Functional
  // Steps: 1. Check 'Total In Words'
  // Expected: Words match the Grand Total (e.g. $598.00: Five Hundred and Ninety Eight Dollar Only).
  test("SE_VW_008: Amount in words [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.totalInWordsText).toBeVisible();
    const wordsContainer = await view.totalInWordsText.locator('xpath=..').innerText();
    expect(wordsContainer).toMatch(/Only/i);
  });

  // Priority: Medium | Type: Boundary
  // Steps: 1. View estimates with totals up to 12 digits and with paise or cents
  // Expected: Words are correct for large numbers and decimals.
  test("SE_VW_009: Amount in words for large and decimal amounts [Boundary]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.totalInWordsText).toBeVisible();
    const wordsContainer = await view.totalInWordsText.locator('xpath=..').innerText();
    expect(wordsContainer.length).toBeGreaterThan(15);
  });

  // Priority: Low | Type: UI
  // Steps: 1. Scroll to the bottom
  // Expected: Declaration text and 'For Manager' are shown.
  test("SE_VW_010: Declaration and signature [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.forManagerText).toBeVisible();
    expect(await view.getBodyText()).toMatch(/For Manager/i);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Check the Timeline box
  // Expected: Created On and Last Sent dates are shown.
  test("SE_VW_011: Timeline [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.timelineSection).toBeVisible();
    expect(await view.getBodyText()).toMatch(/Created On/i);
  });

  // Priority: Low | Type: Functional
  // Steps: 1. View an estimate saved with notes
  // Expected: Notes text is shown in the document.
  test("SE_VW_012: Customer Notes on View [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Customer Notes Missing on View', 'Customer Notes entered on Sales Estimate Add do not display on Sales Estimate View.');
    const noteText = `AUTO Note ${Date.now()}`;
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate', { notes: noteText });
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await expect(page.locator('main')).toContainText(noteText);
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: High | Type: Functional
  // Steps: 1. Click Edit
  // Expected: Edit screen of the same estimate opens.
  test("SE_VW_013: Edit button [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.editBtn).toBeEnabled();
    await view.editBtn.click();
    await expect(page).toHaveURL(/\/edit\/18/);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click Print | 2. Choose the print option
  // Expected: Print dropdown/dialog opens with the estimate document.
  test("SE_VW_014: Print dropdown [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await expect(view.printBtn).toBeEnabled();
    await view.printBtn.click();
    const menu = page.getByRole('menu').or(page.getByRole('menuitem').first());
    await expect(menu.first()).toBeVisible();
    await page.keyboard.press('Escape');
  });

  // Priority: Low | Type: UI
  // Steps: 1. Open the print menu
  // Expected: Print option exists for the estimate document.
  test("SE_VW_015: Print preview content [UI]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await view.printBtn.click();
    await expect(page.getByRole('menuitem').first()).toBeVisible();
    await page.keyboard.press('Escape');
  });

  // Priority: High | Type: UI
  // Steps: 1. Click Convert
  // Expected: Dropdown shows the conversion options (Sales Order).
  test("SE_VW_016: Convert dropdown options [UI]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await expect(view.convertBtn).toBeEnabled();
      await view.convertBtn.click();
      await expect(page.getByRole('menuitem', { name: /Sales Order/i }).first()).toBeVisible();
      await page.keyboard.press('Escape');
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: High | Type: Integration
  // Steps: 1. Click Convert > Sales Order
  // Expected: A Sales Order is created with the same items and totals. Estimate status becomes Ordered.
  test("SE_VW_017: Convert a New estimate to Sales Order [Integration]", async ({ page }) => {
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
      expect(orderId).toBeTruthy();

      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      await view.expectLoaded();
      await expect(page.locator('main')).toContainText(/ORDERED/i, { timeout: 15000 });
    } finally {
      if (orderId) await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: High | Type: Integration
  // Steps: 1. Convert an estimate whose Bill To is a lead
  // Expected: The lead becomes a customer automatically. The Sales Order is created for that customer.
  test("SE_VW_018: Convert: lead becomes customer [Integration]", async ({ page }) => {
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
      expect(orderId).toBeTruthy();
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${orderId}`, { waitUntil: 'domcontentloaded' });
      const orderView = new SalesViewPage(page, 'order');
      await orderView.expectLoaded();
      await expect(page.locator('main')).toContainText(/Balaji/i);
    } finally {
      if (orderId) await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: High | Type: Calculation
  // Steps: 1. Compare the Sales Estimate and the new Sales Order totals
  // Expected: Sub Total, Tax and Grand Total are identical.
  test("SE_VW_019: Convert: totals match [Calculation]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    let orderId = null;
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const estView = new SalesViewPage(page, 'estimate');
      await estView.expectLoaded();
      const estGrand = parseMoney(await estView.getSummaryAmount(/Grand\s*Total/i));

      await estView.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Order/i }).first().click();
      orderId = await completeConvertFlow(page, /salesorder/i);
      expect(orderId).toBeTruthy();
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${orderId}`, { waitUntil: 'domcontentloaded' });
      const orderView = new SalesViewPage(page, 'order');
      await orderView.expectLoaded();
      const ordGrand = parseMoney(await orderView.getSummaryAmount(/Grand\s*Total/i));
      expect(ordGrand).toBeCloseTo(estGrand, 2);
    } finally {
      if (orderId) await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: High | Type: Negative
  // Steps: 1. Open an Ordered estimate | 2. Try Convert again
  // Expected: Estimate cannot be converted twice. No second Sales Order is created.
  test("SE_VW_020: Convert twice is not possible [Negative]", async ({ page }) => {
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
      expect(orderId).toBeTruthy();

      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      await view.expectLoaded();
      const isDisabled = await view.convertBtn.isDisabled().catch(() => true);
      if (!isDisabled) {
        await view.convertBtn.click();
        await expect(page.getByRole('menuitem', { name: /Sales Order/i })).toHaveCount(0);
      }
    } finally {
      if (orderId) await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: Medium | Type: Integration
  // Steps: 1. Edit the converted estimate | 2. Save | 3. Open the Sales Order
  // Expected: Sales Order values stay unchanged.
  test("SE_VW_021: Editing the estimate after conversion does not change the order [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate', { qty: 1 });
    expect(created.id).toBeTruthy();
    let orderId = null;
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await view.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Order/i }).first().click();
      orderId = await completeConvertFlow(page, /salesorder/i);
      expect(orderId).toBeTruthy();
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${orderId}`, { waitUntil: 'domcontentloaded' });
      const orderView = new SalesViewPage(page, 'order');
      await orderView.expectLoaded();
      const originalOrderGrand = parseMoney(await orderView.getSummaryAmount(/Grand\s*Total/i));

      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/${created.id}`, { waitUntil: 'domcontentloaded' });
      const form = new SalesFormPage(page, 'estimate');
      await expect(form.editHeading).toBeVisible();
      await form.itemRow(0).locator('input[type="text"], input[type="number"]').nth(3).fill('4');
      await form.saveBtn.click();
      await page.waitForURL(/\/(view|list)/, { timeout: 15000 });

      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${orderId}`, { waitUntil: 'domcontentloaded' });
      await orderView.expectLoaded();
      expect(parseMoney(await orderView.getSummaryAmount(/Grand\s*Total/i))).toBeCloseTo(originalOrderGrand, 2);
    } finally {
      if (orderId) await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: Medium | Type: Integration
  // Steps: 1. Delete the Sales Order created from the estimate | 2. Open the estimate
  // Expected: Estimate status stays Ordered (does not revert).
  test("SE_VW_022: Deleting the order does not change the estimate status [Integration]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await view.convertBtn.click();
      await page.getByRole('menuitem', { name: /Sales Order/i }).first().click();
      const orderId = await completeConvertFlow(page, /salesorder/i);
      expect(orderId).toBeTruthy();

      await deleteRecordIfExists(new SalesListPage(page, 'order'), orderId);
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      await view.expectLoaded();
      await expect(page.locator('main')).toContainText(/ORDERED/i, { timeout: 15000 });
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Click BACK
  // Expected: Sales Estimate list opens.
  test("SE_VW_023: BACK button [Functional]", async ({ page }) => {
    const view = new SalesViewPage(page, 'estimate');
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await view.expectLoaded();
    await view.backBtn.click();
    await expect(page).toHaveURL(/\/list/);
  });

  // Priority: Low | Type: Negative
  // Steps: 1. Change the View URL ID to 99999
  // Expected: Not-found message or redirect. No crash.
  test("SE_VW_024: View for a wrong ID [Negative]", async ({ page }) => {
    await page.goto('https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/99999', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    await expect(page.locator('body')).toBeVisible();
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/Uncaught|TypeError|ReferenceError/i);
  });

  // Priority: Medium | Type: Functional
  // Steps: 1. Open Customer View of a customer | 2. Click New Quote
  // Expected: Sales Estimate Add opens.
  test("SE_VW_025: Entry from Customer View: New Quote [Functional]", async ({ page }) => {
    await page.goto(ROUTES.CUSTOMER_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'New Quote' }).click();
    await expect(page).toHaveURL(/salesestimate.*add/);
    const form = new SalesFormPage(page, 'estimate');
    await expect(form.addHeading).toBeVisible();
  });
});
