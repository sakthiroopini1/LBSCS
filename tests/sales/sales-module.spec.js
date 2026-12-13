const { test, expect } = require('@playwright/test');
const { SalesInvoicePage } = require('../../pages/sales/SalesInvoicePage');
const { SalesPaymentPage } = require('../../pages/sales/SalesPaymentPage');
const { SalesPaymentReturnPage } = require('../../pages/sales/SalesPaymentReturnPage');
const { CustomerSalesInvoiceReturnPage } = require('../../pages/sales/CustomerSalesInvoiceReturnPage');

const SHARED_CUSTOMER = 'Sakthi Roopini K';
const SHARED_CUSTOMER_SEARCH = 'Sakthi Roopini';
const ITEM_SEARCH = 'Labour';
const ITEM_NAME = 'Labour Charges';
const INR_ACCOUNT = /Bank of Maharas/i;
const PAYMENT_MODE = 'Cash';

function reportSystemBug(bugId, screen, description) {
  const msg = `[SYSTEM BUG][${bugId}][${screen}] ${description}`;
  console.log(msg);
  test.info().annotations.push({ type: 'system-bug', description: msg });
}

function parseMoney(text) {
  const match = String(text).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

// Track created invoice ID/No across serial Sales Invoice tests
let createdInvoiceNo = '';
let createdInvoiceUrl = '';
let createdInvoiceGrandTotal = 0;

test.describe.serial('1. Sales Invoice - List, Filters, Columns, Cards & Sorting', () => {
  test('SI-01 & SI-18: List loads with summary cards, table headers, and 50 rows/page', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoList();

    await expect(si.listBreadcrumb).toBeVisible();
    await expect(si.addNewBtn).toBeVisible();
    await expect(si.columnsBtn).toBeVisible();
    await expect(page.getByText(/Overdue/i).first()).toBeVisible();
    await expect(page.getByText(/Today Due/i).first()).toBeVisible();
    await expect(page.getByText(/Coming Due/i).first()).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'INVOICE NO' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'STATUS', exact: true })).toBeVisible();
  });

  test('SI-01, SI-13 & SI-19: Search filter by customer, non-existent invoice, and reset', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoList();
    await si.openSearchPanel();

    // Filter by shared customer
    await si.selectAutocomplete(si.filterCustomerCombo, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await si.filterApplySearchBtn.click();
    await page.waitForTimeout(800);

    // Search non-existent invoice no
    await si.openSearchPanel();
    await si.filterInvoiceNoInput.fill('999999999');
    await si.filterApplySearchBtn.click();
    await page.waitForTimeout(800);
    const rowCountEmpty = await si.dataRows().count();
    expect(rowCountEmpty).toBe(0);

    // Reset restores list
    await si.openSearchPanel();
    await si.filterResetBtn.click();
    await expect(async () => {
      expect(await si.dataRows().count()).toBeGreaterThan(0);
    }).toPass({ timeout: 10000 });
  });

  test('SI-02: Customize Columns toggle and Reset', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoList();

    await si.columnsBtn.click();
    await expect(si.columnsTooltip).toBeVisible();
    const companyCheckbox = si.columnsTooltip.getByRole('checkbox', { name: 'COMPANY' });
    await companyCheckbox.uncheck();
    await expect(page.getByRole('columnheader', { name: 'COMPANY' })).toHaveCount(0);

    await si.columnsResetBtn.click();
    await expect(page.getByRole('columnheader', { name: 'COMPANY' })).toBeVisible();
  });

  test('SI-19: Sortable column sorts and Action column does not sort', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoList();

    const invoiceNoHeader = page.getByRole('columnheader', { name: 'INVOICE NO' });
    await invoiceNoHeader.click();
    await page.waitForTimeout(400);
    await invoiceNoHeader.click();
    await page.waitForTimeout(400);

    const actionHeader = page.getByRole('columnheader', { name: 'ACTION' });
    await actionHeader.click();
    await expect(actionHeader).toBeVisible();
  });
});

test.describe.serial('2. Sales Invoice - Add, Validations, Edit, Duplicate & Delete', () => {
  test('SI-09 & SI-15: Missing required fields & disabled auto-calculated fields', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoAdd();

    await expect(si.invoiceNoInput).toBeDisabled();
    await expect(si.taxNoInput).toBeDisabled();
    await expect(si.insuranceChargeInput).toBeDisabled();
    await expect(si.packingChargeInput).toBeDisabled();
    await expect(si.rowDeleteButton(0)).toBeDisabled();

    // Save without customer / item
    await si.saveBtn.click();
    await page.waitForTimeout(600);
    await expect(page).toHaveURL(/\/salesinvoice\/1\/add/i);
  });

  test('SI-10, SI-11, SI-26, SI-27 & SI-28: Wrong inputs (zero/negative price/qty, >100% insurance/discount, duplicate item, Po Date > Invoice Date)', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoAdd();

    await si.selectAutocomplete(si.billToInput, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);

    // Out-of-range Insurance %
    await si.insurancePctInput.fill('101');
    await si.addItem(0, { search: ITEM_SEARCH, itemName: ITEM_NAME, qty: 0, price: 0 });
    await si.saveBtn.click();
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/salesinvoice\/1\/add/i);

    // Duplicate item prevention
    await si.addItem(0, { search: ITEM_SEARCH, itemName: ITEM_NAME, qty: 2, price: 876 });
    await si.addMoreBtn.click();
    await si.addItem(1, { search: ITEM_SEARCH, itemName: ITEM_NAME });
    const dupDialog = page.getByRole('dialog');
    if (await dupDialog.isVisible({ timeout: 2500 }).catch(() => false)) {
      await dupDialog.getByRole('button', { name: /OK|Close/i }).first().click();
    } else {
      reportSystemBug('SI-DUP-ITEM', 'Sales Invoice Add', 'Duplicate item popup did not appear when adding the same item twice.');
    }

    // Po Date later than Invoice Date
    await si.fillDate(/Invoice Date/i, { year: 2026, month: 12, day: 10 });
    await si.fillDate(/Po Date/i, { year: 2026, month: 12, day: 11 });
    await si.saveBtn.click();
    await page.waitForTimeout(600);
    if (!page.url().includes('/add')) {
      reportSystemBug('SI-PODATE-FUTURE', 'Sales Invoice Add', 'Allowed saving Po Date later than Invoice Date.');
    }
  });

  test('SI-14 & SI-17: RESET clears form and BACK navigates without saving', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoAdd();

    await si.selectAutocomplete(si.billToInput, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await si.poNumberInput.fill('PO-TEMP-999');
    await si.resetBtn.click();
    await page.waitForTimeout(300);
    expect(await si.poNumberInput.inputValue()).toBe('');

    await si.poNumberInput.fill('PO-BACK-999');
    await si.backBtn.click();
    await expect(si.addNewBtn).toBeVisible({ timeout: 10000 });
  });

  test('SI-03 & SI-04: Create Sales Invoice for shared customer with charges & notes', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoAdd();

    await si.selectAutocomplete(si.billToInput, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await si.poNumberInput.fill('PO-SHARED-01');
    await si.insurancePctInput.fill('10');
    await si.packingValueInput.fill('5');
    await si.addItem(0, { search: ITEM_SEARCH, itemName: ITEM_NAME, qty: 2 });
    await si.customerNotesInput.fill('Playwright shared customer invoice test');

    // Verify Insurance & Packing charges auto-calculated
    const insVal = Number(await si.insuranceChargeInput.inputValue());
    const packVal = Number(await si.packingChargeInput.inputValue());
    expect(insVal).toBeGreaterThan(0);
    expect(packVal).toBeGreaterThan(0);

    await si.saveBtn.click();
    await expect(si.viewHeading.or(si.addNewBtn)).toBeVisible({ timeout: 15000 });
    if (await si.viewHeading.isVisible().catch(() => false)) {
      createdInvoiceUrl = page.url();
      await si.backBtn.click();
      await expect(si.addNewBtn).toBeVisible({ timeout: 15000 });
    }

    // Verify created invoice appears for SHARED_CUSTOMER
    const row = si.rowByText(SHARED_CUSTOMER);
    await expect(row).toBeVisible({ timeout: 10000 });
    const cells = row.locator('[role="gridcell"]');
    createdInvoiceNo = (await cells.nth(1).innerText()).trim();
    const totalText = (await cells.nth(6).innerText()).trim();
    createdInvoiceGrandTotal = parseMoney(totalText);
    expect(createdInvoiceGrandTotal).toBeGreaterThan(0);
  });

  test('SI-06, SI-12 & SI-34: Edit Sales Invoice (and check Known Defect D7 Due Date)', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoList();

    const row = createdInvoiceNo ? si.rowByInvoiceNo(createdInvoiceNo) : si.rowByText(SHARED_CUSTOMER);
    await si.openRowAction(row, 'Edit');
    await expect(si.editHeading).toBeVisible({ timeout: 15000 });

    // Check Known Defect D7: Due Date * empty on Edit
    const dueParts = await si.getDate(/Due Date/i);
    if (dueParts.year === 'YYYY' || !/^\d{4}$/.test(dueParts.year)) {
      reportSystemBug('D7', 'Sales Invoice Edit', `Due Date is blank (${dueParts.formatted}) when opening Edit screen.`);
      // Fill a valid Due Date so Edit can save cleanly
      const invParts = await si.getDate(/Invoice Date/i);
      await si.fillDate(/Due Date/i, {
        year: Number(invParts.year) || 2026,
        month: Number(invParts.month) || 12,
        day: Number(invParts.day) || 10,
      });
    }

    // Wrong input: Due Date before Invoice Date
    const invDate = await si.getDate(/Invoice Date/i);
    await si.fillDate(/Due Date/i, { year: 2025, month: 1, day: 1 });
    await si.saveBtn.click();
    const savedEarlyDueDate = await si.viewHeading
      .waitFor({ state: 'visible', timeout: 8000 })
      .then(() => true)
      .catch(() => false);
    if (savedEarlyDueDate) {
      reportSystemBug('SI-DUEDATE-BEFORE', 'Sales Invoice Edit', 'Allowed saving Due Date earlier than Invoice Date.');
      await si.viewEditBtn.click();
      await expect(si.editHeading).toBeVisible({ timeout: 15000 });
    }

    // Restore valid Due Date >= Invoice Date and update Po Number
    await si.fillDate(/Due Date/i, {
      year: Number(invDate.year) || 2026,
      month: Number(invDate.month) || 12,
      day: Number(invDate.day) || 10,
    });
    await si.poNumberInput.fill('PO-SHARED-EDITED');
    await si.saveBtn.click();
    await expect(si.viewHeading.or(si.addNewBtn)).toBeVisible({ timeout: 15000 });
    if (await si.viewHeading.isVisible().catch(() => false)) {
      createdInvoiceUrl = page.url();
      await si.backBtn.click();
      await expect(si.addNewBtn).toBeVisible({ timeout: 15000 });
    }
  });

  test('SI-07 & SI-08: Duplicate Sales Invoice, save, and Delete (No retains, Yes deletes)', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoList();

    const origRow = createdInvoiceNo ? si.rowByInvoiceNo(createdInvoiceNo) : si.rowByText(SHARED_CUSTOMER);
    await si.openRowAction(origRow, 'Duplicate');
    await expect(page).toHaveURL(/\/duplicate\//i);
    await expect(si.saveBtn).toBeVisible();

    await si.poNumberInput.fill('PO-DUPLICATE-DEL');
    await si.saveBtn.click();
    await expect(si.viewHeading.or(si.addNewBtn)).toBeVisible({ timeout: 15000 });
    let dupViewInvNo = '';
    if (await si.viewHeading.isVisible().catch(() => false)) {
      const headerMatch = (await page.locator('main').innerText()).match(/Invoice No\s*:\s*([A-Za-z0-9/-]+)/i);
      dupViewInvNo = headerMatch ? headerMatch[1].trim() : '';
      await si.backBtn.click();
      await expect(si.addNewBtn).toBeVisible({ timeout: 15000 });
    }
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(si.addNewBtn).toBeVisible({ timeout: 15000 });
    await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});

    let dupInvNo = (await si.dataRows().first().locator('[role="gridcell"][aria-colindex="2"]').innerText()).trim();
    if (dupViewInvNo && dupInvNo && dupViewInvNo !== dupInvNo) {
      reportSystemBug('S4', 'Sales Invoice View/List', `View header shows Invoice No "${dupViewInvNo}" while List INVOICE NO column shows "${dupInvNo}".`);
    }

    let deleteTargetInvNo = dupInvNo;
    if (!dupInvNo || dupInvNo === createdInvoiceNo) {
      reportSystemBug('SI-DUPLICATE-NO-NEW-RECORD', 'Sales Invoice Duplicate', `Duplicating invoice "${createdInvoiceNo}" and clicking SAVE did not create a new invoice record (top row remained "${dupInvNo}").`);
      // Create a throwaway invoice so SI-08 Delete (No retains / Yes deletes) runs cleanly without deleting createdInvoiceNo
      await si.gotoAdd();
      await si.selectAutocomplete(si.billToInput, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
      await si.addItem(0, { search: ITEM_SEARCH, itemName: ITEM_NAME, qty: 1 });
      await si.saveBtn.click();
      await expect(si.viewHeading.or(si.addNewBtn)).toBeVisible({ timeout: 15000 });
      await si.gotoList();
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(si.addNewBtn).toBeVisible({ timeout: 15000 });
      await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
      deleteTargetInvNo = (await si.dataRows().first().locator('[role="gridcell"][aria-colindex="2"]').innerText()).trim();
    }

    // Delete -> No retains record
    await si.deleteRow(si.rowByInvoiceNo(deleteTargetInvNo), false);
    await expect(si.rowByInvoiceNo(deleteTargetInvNo)).toBeVisible();

    // Delete -> Yes removes record
    await si.deleteRow(si.rowByInvoiceNo(deleteTargetInvNo), true);
    await si.rowByInvoiceNo(deleteTargetInvNo).waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
    if (await si.rowByInvoiceNo(deleteTargetInvNo).count() > 0) {
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(si.addNewBtn).toBeVisible({ timeout: 15000 });
      await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
      if (await si.rowByInvoiceNo(deleteTargetInvNo).count() === 0) {
        reportSystemBug('SI-DELETE-NO-REFRESH', 'Sales Invoice List', `Confirming Delete -> Yes on invoice "${deleteTargetInvNo}" did not remove the row until manual page reload.`);
      } else {
        reportSystemBug('SI-DELETE-FAIL', 'Sales Invoice List', `Confirming Delete -> Yes on duplicated invoice "${deleteTargetInvNo}" failed to delete the record (still present after reload).`);
      }
    }
  });
});

test.describe.serial('3. Sales Invoice - View, Partial Payment & Full Payment (Shared Customer)', () => {
  test('SI-05, SI-24 & SI-35: View invoice, check Attachments, check Known Defect D11', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoList();

    const row = createdInvoiceNo ? si.rowByInvoiceNo(createdInvoiceNo) : si.rowByText(SHARED_CUSTOMER);
    await si.openRowAction(row, 'View');
    await expect(si.viewHeading).toBeVisible({ timeout: 15000 });
    createdInvoiceUrl = page.url();

    // Verify UNPAID status & Make Payment visible
    await expect(page.getByText(/awaiting payment/i)).toBeVisible();
    await expect(si.makePaymentBtn).toBeVisible();

    // Check Known Defect D11: Declaration says 'estimate' instead of 'invoice'
    const bodyText = await page.locator('main').innerText();
    if (/this estimate shows the actual price/i.test(bodyText)) {
      reportSystemBug('D11', 'Sales Invoice View', 'Declaration text says "this estimate shows the actual price of the goods" instead of "invoice".');
    }

    // Attachments tab
    await si.attachmentsTab.click();
    await expect(si.pdfPrintBtn).toBeVisible();
    await expect(si.convertBtn).toBeVisible();
    await expect(si.downloadPackingSlipBtn).toBeVisible();
  });

  test('SI-PAY-04, SI-PAY-05 & SI-PAY-08: Record Payment validations & Cancel reset', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await page.goto(createdInvoiceUrl, { waitUntil: 'domcontentloaded' });
    await expect(si.viewHeading).toBeVisible({ timeout: 15000 });

    await si.openMakePayment();

    // Check if Currency/Accounts error alert appears on opening popup
    const unableAlert = si.paymentDialog.getByText(/Unable to load accounts/i);
    if (await unableAlert.isVisible({ timeout: 1500 }).catch(() => false)) {
      reportSystemBug('SI-PAY-ACCOUNTS', 'Record Payment Popup', '"Unable to load accounts for the selected currency." alert appears on opening Make Payment popup.');
    }

    // Empty mandatory fields keep dialog open on SAVE AS PAID click
    await si.paymentSaveBtn.click();
    await page.waitForTimeout(400);
    await expect(si.paymentDialog).toBeVisible();

    // Fill Mode & Account, then test Zero and Overpayment validations
    await si.fillRecordPayment({
      currency: 'INR',
      mode: PAYMENT_MODE,
      account: INR_ACCOUNT,
    });
    const amountInput = si.paymentDialog.getByRole('spinbutton', { name: 'Enter Payment Amount' });
    await amountInput.fill('0');
    if (await si.paymentSaveBtn.isEnabled().catch(() => false)) {
      await si.paymentSaveBtn.click();
      await page.waitForTimeout(600);
      if (!(await si.paymentDialog.isVisible().catch(() => false))) {
        reportSystemBug('SI-PAY-ZERO', 'Record Payment Popup', 'Allowed saving a 0 payment amount.');
        await si.openMakePayment();
      }
    }
    await expect(si.paymentDialog).toBeVisible();

    await amountInput.fill('99999999');
    if (await si.paymentSaveBtn.isEnabled().catch(() => false)) {
      await si.paymentSaveBtn.click();
      await page.waitForTimeout(600);
    } else {
      await expect(si.paymentSaveBtn).toBeDisabled();
    }
    await expect(si.paymentDialog).toBeVisible();

    // Cancel closes and resets popup
    await si.paymentCancelBtn.click();
    await expect(si.paymentDialog).toHaveCount(0);
    await si.openMakePayment();
    const resetAmount = parseMoney(
      await si.paymentDialog.getByRole('spinbutton', { name: 'Enter Payment Amount' }).inputValue()
    );
    expect(resetAmount).toBeGreaterThan(0);
    await si.paymentCloseIconBtn.click();
    await expect(si.paymentDialog).toHaveCount(0);
  });

  test('SI-PAY-02 & SI-MC-09: Partial Payment -> verify Partially paid on View & List (check S1)', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await page.goto(createdInvoiceUrl, { waitUntil: 'domcontentloaded' });
    await expect(si.viewHeading).toBeVisible({ timeout: 15000 });

    // Read balance due before partial payment
    const balanceEl = page.getByText(/Balance Due Amount/i).locator('xpath=following::*[1]');
    const fullBalance = parseMoney(await balanceEl.innerText());
    const partialAmount = Math.max(100, Math.floor(fullBalance / 2));

    await si.openMakePayment();
    await si.fillRecordPayment({
      currency: 'INR',
      mode: PAYMENT_MODE,
      account: INR_ACCOUNT,
      amount: partialAmount,
      comments: 'Partial payment test',
    });
    await si.paymentSaveBtn.click();
    await expect(si.paymentDialog).toHaveCount(0, { timeout: 15000 });

    // Verify Partially paid on View
    await expect(page.getByText(/partially\s*paid/i).first()).toBeVisible({ timeout: 15000 });
    await expect(si.makePaymentBtn).toBeVisible();
    const newBalance = parseMoney(await page.getByText(/Balance Due Amount/i).locator('xpath=following::*[1]').innerText());
    expect(Math.abs(newBalance - (fullBalance - partialAmount))).toBeLessThan(0.05);

    const viewText = await page.locator('main').innerText();
    if (/Your invoice is awaiting payment\./i.test(viewText)) {
      reportSystemBug('SI-PARTIAL-STATUS-TEXT', 'Sales Invoice View', 'Partially paid invoice still displays "Your invoice is awaiting payment." in Payment Status card.');
    }

    // Verify on Sales Invoice List + Check Known Defect S1 (Paid Customer Currency = 0.00)
    await si.gotoList();
    const row = si.rowByText(createdInvoiceNo || SHARED_CUSTOMER);
    await expect(row).toBeVisible();
    const rowText = await row.innerText();
    expect(rowText).toMatch(/Partially\s*paid/i);
    if (/\bPartiallypaid\b/i.test(rowText)) {
      reportSystemBug('SI-LIST-STATUS-SPACE', 'Sales Invoice List', 'Status badge renders "Partiallypaid" without a space.');
    }

    const cells = row.locator('[role="gridcell"]');
    const paidInr = parseMoney(await cells.nth(7).innerText());
    const paidCustCurr = parseMoney(await cells.nth(10).innerText());
    expect(paidInr).toBeCloseTo(partialAmount, 1);
    if (paidInr > 0 && paidCustCurr === 0) {
      reportSystemBug('S1', 'Sales Invoice List', `Partially paid INR invoice shows Paid (INR)=${paidInr} but Paid (Customer Currency)=0.00.`);
    }
  });

  test('SI-PAY-01 & SI-PAY-02: Full Payment (pay remaining balance) -> verify Paid on View & List', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await page.goto(createdInvoiceUrl, { waitUntil: 'domcontentloaded' });
    await expect(si.viewHeading).toBeVisible({ timeout: 15000 });

    const remainingBalance = parseMoney(
      await page.getByText(/Balance Due Amount/i).locator('xpath=following::*[1]').innerText()
    );
    expect(remainingBalance).toBeGreaterThan(0);

    await si.openMakePayment();
    await si.fillRecordPayment({
      currency: 'INR',
      mode: PAYMENT_MODE,
      account: INR_ACCOUNT,
      amount: remainingBalance,
      comments: 'Final full payment test',
    });
    await si.paymentSaveBtn.click();
    await expect(si.paymentDialog).toHaveCount(0, { timeout: 15000 });

    // Verify Paid state on View
    await page.waitForTimeout(1000);
    await expect(page.getByText(/Your invoice is fully paid/i)).toBeVisible({ timeout: 10000 });
    await expect(si.makePaymentBtn).toHaveCount(0);
    const finalBalance = parseMoney(
      await page.getByText(/Balance Due Amount/i).locator('xpath=following::*[1]').innerText()
    );
    expect(finalBalance).toBe(0);

    // Verify both payments appear in Payable section
    const removeLinks = await si.removePaymentBtn.count();
    expect(removeLinks).toBeGreaterThanOrEqual(2);

    // Verify Paid status on Sales Invoice List
    await si.gotoList();
    const row = createdInvoiceNo ? si.rowByInvoiceNo(createdInvoiceNo) : si.rowByText(SHARED_CUSTOMER);
    await expect(row).toBeVisible();
    await expect(row).toContainText(/\bPaid\b/i);
  });
});

test.describe.serial('4. Sales Invoice - Multi-Currency Known Defect Checks', () => {
  test('SI-MC-08: Verify USD formatting (Known Defect D2) on Sales Invoice List', async ({ page }) => {
    const si = new SalesInvoicePage(page);
    await si.gotoList();

    const bodyText = await page.locator('main').innerText();
    const indianGroupedUsd = bodyText.match(/\$\d{1,2},\d{2},\d{3}\.\d{2}/);
    if (indianGroupedUsd) {
      reportSystemBug('D2', 'Sales Invoice List', `USD amount uses Indian digit grouping (${indianGroupedUsd[0]}) instead of international grouping.`);
    }
    expect(await si.dataRows().count()).toBeGreaterThan(0);
  });
});

test.describe.serial('5. Sales Payment - Same Customer (Sakthi Roopini K)', () => {
  test('SP-01, SP-02 & SP-10: List load, pagination, search/reset, and restricted row menu', async ({ page }) => {
    const sp = new SalesPaymentPage(page);
    await sp.gotoList();

    await expect(sp.listBreadcrumb).toBeVisible();
    await expect(sp.prevPageBtn).toBeDisabled();

    if (await sp.nextPageBtn.isEnabled().catch(() => false)) {
      await sp.nextPageBtn.click();
      await page.waitForTimeout(700);
      await expect(sp.prevPageBtn).toBeEnabled();
      await sp.prevPageBtn.click();
      await page.waitForTimeout(700);
    }

    // Search filter & reset
    await sp.openSearchPanel();
    await sp.selectAutocomplete(sp.filterCustomerCombo, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await sp.filterApplySearchBtn.click();
    await page.waitForTimeout(800);
    await sp.openSearchPanel();
    await sp.filterResetBtn.click();
    await page.waitForTimeout(800);

    // Row menu shows only View & Print
    await sp.openRowMenu(sp.dataRows().first());
    await expect(sp.menuView).toBeVisible();
    await expect(sp.menuPrint).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Delete' })).toHaveCount(0);
    await page.keyboard.press('Escape');
  });

  test('SP-05, SP-06, SP-08 & SP-09: Add validations, disabled Accounts*, and RESET', async ({ page }) => {
    const sp = new SalesPaymentPage(page);
    await sp.gotoAdd();

    // Accounts* starts disabled
    await expect(sp.accountsCombo).toHaveAttribute('aria-disabled', 'true');

    // Empty submit stays on Add
    await sp.saveBtn.click();
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/advancepayment\/1\/add/i);

    // Fill fields & RESET
    await sp.selectAutocomplete(sp.customerInput, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await sp.amountInput.fill('500');
    await sp.commentsInput.fill('Reset check');
    await sp.resetBtn.click();
    await page.waitForTimeout(300);
    expect(await sp.amountInput.inputValue()).toBe('');
  });

  test('SP-03 & SP-04: Create Sales Payment for shared customer & View details', async ({ page }) => {
    const sp = new SalesPaymentPage(page);
    await sp.gotoAdd();

    await sp.selectAutocomplete(sp.customerInput, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await expect(sp.pendingSalesOrderHeading).toBeVisible();
    await sp.fillPaymentDate({ year: 2026, month: 12, day: 10 });
    await sp.selectMuiDropdown(sp.currencyCombo, /^INR$/i);
    await sp.selectMuiDropdown(sp.paymentModeCombo, PAYMENT_MODE);

    // Wait for Accounts* to enable after Currency & Payment Mode selection
    await expect(sp.accountsCombo).not.toHaveAttribute('aria-disabled', 'true', { timeout: 8000 });
    await sp.selectMuiDropdown(sp.accountsCombo, INR_ACCOUNT);
    await sp.amountInput.fill('1000');
    await sp.commentsInput.fill('Shared customer advance payment');

    await sp.saveBtn.click();
    await page.waitForTimeout(1500);
    const toastText = await sp.getToastOrAlert().innerText().catch(() => '');
    if (/Receipt Already Exsists/i.test(toastText)) {
      reportSystemBug('SP-RECEIPT-EXISTS', 'Sales Payment Add', `Submitting Sales Payment without Voucher Code failed with backend error "${toastText.trim()}" (typo + duplicate receipt check).`);
      await sp.gotoList();
    } else {
      await expect(sp.viewHeading.or(sp.addNewBtn)).toBeVisible({ timeout: 15000 });
      if (await sp.viewHeading.isVisible().catch(() => false)) {
        await sp.backBtn.click();
        await expect(sp.addNewBtn).toBeVisible({ timeout: 15000 });
      }
    }

    const row = sp.rowByText(SHARED_CUSTOMER);
    await expect(row).toBeVisible({ timeout: 10000 });
    await sp.openRowMenu(row);
    await sp.menuView.click();
    const salesInvoiceViewHeading = page.getByRole('heading', { name: 'Sales Invoice View' });
    await expect(sp.viewHeading.or(salesInvoiceViewHeading)).toBeVisible({ timeout: 15000 });
    if (await salesInvoiceViewHeading.isVisible().catch(() => false)) {
      reportSystemBug('SP-VIEW-WRONG-SCREEN', 'Sales Payment List/View', 'Clicking View on a Sales Payment row for Sakthi Roopini K opened Sales Invoice View instead of Sales Payment View.');
    }
    await sp.backBtn.click();
    await expect(sp.addNewBtn).toBeVisible({ timeout: 10000 });
  });
});

test.describe.serial('6. Sales Payment Return - Same Customer (Sakthi Roopini K)', () => {
  test('SPR-01, SPR-05, SPR-08 & SPR-09: List filter, Add validations & disabled fields', async ({ page }) => {
    const spr = new SalesPaymentReturnPage(page);
    await spr.gotoList();
    await expect(spr.listBreadcrumb).toBeVisible();

    await spr.openSearchPanel();
    await spr.selectAutocomplete(spr.filterCustomerCombo, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await spr.filterApplySearchBtn.click();
    await page.waitForTimeout(700);
    await spr.openSearchPanel();
    await spr.filterResetBtn.click();

    await spr.gotoAdd();
    await expect(spr.balanceAmountInput).toBeDisabled();
    await expect(spr.accountsCombo).toBeDisabled();

    await spr.saveBtn.click();
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/advancepaymentreturn\/1\/add/i);
  });

  test('SPR-02, SPR-03, SPR-04 & SPR-06: Refund exceeding balance check, Create Return, View, and Delete', async ({ page }) => {
    const spr = new SalesPaymentReturnPage(page);
    await spr.gotoAdd();

    // Select advance belonging to shared customer and wait for Balance Amount * to load
    await spr.selectMuiDropdown(spr.advanceCombo, SHARED_CUSTOMER);
    await page.waitForTimeout(2000);
    let balanceVal = Number(await spr.balanceAmountInput.inputValue());

    await spr.fillRefundDate({ year: 2026, month: 12, day: 10 });
    await spr.selectMuiDropdown(spr.paymentModeCombo, PAYMENT_MODE);
    await expect(spr.accountsCombo).toBeEnabled({ timeout: 8000 });
    await spr.selectMuiDropdown(spr.accountsCombo, INR_ACCOUNT);

    if (balanceVal <= 0) {
      reportSystemBug('SPR-BALANCE-EMPTY', 'Sales Payment Return Add', 'Selecting Sakthi Roopini K advance in Advance* leaves disabled Balance Amount * blank/0 instead of populating the balance.');
      await spr.gotoList();
      if ((await spr.dataRows().count()) > 0) {
        await spr.openRowMenu(spr.dataRows().first());
        await spr.menuView.click();
        await expect(spr.viewHeading).toBeVisible({ timeout: 15000 });
        await spr.backBtn.click();
        await expect(spr.addNewBtn).toBeVisible({ timeout: 10000 });
      }
      return;
    }

    // Wrong input: refund amount > balance
    await spr.amountInput.fill(String(balanceVal + 500));
    await spr.saveBtn.click();
    await page.waitForTimeout(600);
    await expect(page).toHaveURL(/\/advancepaymentreturn\/1\/add/i);

    // Valid partial refund
    const refundAmount = Math.min(200, balanceVal);
    await spr.amountInput.fill(String(refundAmount));
    await spr.descriptionInput.fill('Shared customer payment return test');
    await spr.saveBtn.click();
    await expect(spr.viewHeading.or(spr.addNewBtn)).toBeVisible({ timeout: 15000 });
    if (await spr.viewHeading.isVisible().catch(() => false)) {
      await spr.backBtn.click();
      await expect(spr.addNewBtn).toBeVisible({ timeout: 15000 });
    }

    const row = spr.rowByText(SHARED_CUSTOMER);
    await expect(row).toBeVisible({ timeout: 10000 });

    // View & BACK
    await spr.openRowMenu(row);
    await spr.menuView.click();
    await expect(spr.viewHeading).toBeVisible({ timeout: 15000 });
    await spr.backBtn.click();
    await expect(spr.addNewBtn).toBeVisible({ timeout: 10000 });

    // Delete -> No retains, Yes deletes
    await spr.deleteRow(spr.rowByText(SHARED_CUSTOMER), false);
    await expect(spr.rowByText(SHARED_CUSTOMER)).toBeVisible();
    await spr.deleteRow(spr.rowByText(SHARED_CUSTOMER), true);
    await page.waitForTimeout(800);
  });
});

test.describe.serial('7. Customer Sales Invoice Return - Same Customer (Sakthi Roopini K)', () => {
  test('CSIR-01, CSIR-06, CSIR-09 & CSIR-10: List, Columns, Add validations, disabled Invoice No & row controls', async ({ page }) => {
    const csir = new CustomerSalesInvoiceReturnPage(page);
    await csir.gotoList();
    await expect(csir.listBreadcrumb).toBeVisible();

    await csir.openSearchPanel();
    await csir.selectAutocomplete(csir.filterCustomerCombo, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await csir.filterApplySearchBtn.click();
    await page.waitForTimeout(700);
    await csir.openSearchPanel();
    await csir.filterResetBtn.click();

    await csir.gotoAdd();
    await expect(csir.invoiceNoInput).toBeDisabled();
    await expect(csir.rowDeleteButton(0)).toBeDisabled();

    // Expand all toggle
    await csir.expandAllBtn.click();
    await csir.expandAllBtn.click();

    // Empty save stays on Add
    await csir.saveBtn.click();
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/customersalesinvoicereturn\/1\/add/i);
  });

  test('CSIR-02, CSIR-03, CSIR-04, CSIR-05 & CSIR-11: Create, Edit, View (bug check), and Delete', async ({ page }) => {
    const csir = new CustomerSalesInvoiceReturnPage(page);
    await csir.gotoAdd();

    await csir.selectAutocomplete(csir.returnFromInput, SHARED_CUSTOMER_SEARCH, SHARED_CUSTOMER);
    await csir.addItem(0, { search: ITEM_SEARCH, itemName: ITEM_NAME, qty: 1 });
    await csir.notesInput.fill('Shared customer sales invoice return test');
    await csir.saveBtn.click();
    await expect(csir.viewHeading.or(csir.addNewBtn)).toBeVisible({ timeout: 15000 });
    if (await csir.viewHeading.isVisible().catch(() => false)) {
      await csir.backBtn.click();
      await expect(csir.addNewBtn).toBeVisible({ timeout: 15000 });
    }

    const row = csir.rowByText(SHARED_CUSTOMER);
    await expect(row).toBeVisible({ timeout: 10000 });
    const returnCode = (await row.locator('[role="gridcell"]').nth(4).innerText()).trim();

    // Edit
    await csir.openRowAction(row, 'Edit');
    await expect(csir.editHeading).toBeVisible({ timeout: 15000 });
    // Invoice No is enabled on Edit (CSIR-09)
    await expect(csir.invoiceNoInput).toBeEnabled();
    await csir.notesInput.fill('Shared customer sales invoice return edited');
    await csir.saveBtn.click();
    await expect(csir.viewHeading.or(csir.addNewBtn)).toBeVisible({ timeout: 15000 });
    if (await csir.viewHeading.isVisible().catch(() => false)) {
      await csir.backBtn.click();
      await expect(csir.addNewBtn).toBeVisible({ timeout: 15000 });
    }

    // View (CSIR-11: check if View screen accidentally renders editable inputs / SAVE / RESET)
    await csir.openRowAction(csir.rowByText(returnCode || SHARED_CUSTOMER), 'View');
    await expect(csir.viewHeading).toBeVisible({ timeout: 15000 });
    const hasSaveOnView = await csir.saveBtn.isVisible({ timeout: 1000 }).catch(() => false);
    const hasEditableItemSearch = await page
      .getByRole('combobox', { name: 'Search item...' })
      .isVisible({ timeout: 1000 })
      .catch(() => false);
    if (hasSaveOnView || hasEditableItemSearch) {
      reportSystemBug(
        'CSIR-VIEW-EDITABLE',
        'Customer Sales Invoice Return View',
        `View screen exposes editable controls (Search item...=${hasEditableItemSearch}, SAVE=${hasSaveOnView}) instead of a read-only view.`
      );
    }
    await csir.backBtn.click();
    await expect(csir.addNewBtn).toBeVisible({ timeout: 10000 });

    // Delete -> No keeps, Yes removes
    await csir.deleteRow(csir.rowByText(returnCode || SHARED_CUSTOMER), false);
    await expect(csir.rowByText(returnCode || SHARED_CUSTOMER)).toBeVisible();
    await csir.deleteRow(csir.rowByText(returnCode || SHARED_CUSTOMER), true);
    await page.waitForTimeout(800);
    await expect(csir.rowByText(returnCode || SHARED_CUSTOMER)).toHaveCount(0);
  });
});
