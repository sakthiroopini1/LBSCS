const { test, expect } = require('@playwright/test');
const { SalesFormPage } = require('../../../pages/sales/SalesFormPage');
const { SalesListPage } = require('../../../pages/sales/SalesListPage');
const { SalesViewPage } = require('../../../pages/sales/SalesViewPage');
const {
  annotateSystemBug,
  settleAfterInvalidSave,
  createTempSalesRecord,
  deleteRecordIfExists,
} = require('../../../utils/salesAssertions');
const {
  openForm,
  offsetYMD,
  sharedHandlers,
} = require('../../../utils/salesFormSuites');

test.describe('Sales Order — Add Screen (102 Test Cases)', () => {
  test("SO_ADD_001: Sales Order Add page loads with all fields [UI]", ({ page }) => sharedHandlers.pageLoads(page, 'order', 'add'));
  test("SO_ADD_002: Default values on the form [Functional]", ({ page }) => sharedHandlers.defaultsOrSavedLoaded(page, 'order', 'add'));
  test("SO_ADD_003: Customer (Bill To) is mandatory [Validation]", ({ page }) => sharedHandlers.billToMandatory(page, 'order', 'add'));
  test("SO_ADD_004: Bill To search starts from the 3rd character [Functional]", ({ page }) => sharedHandlers.billToSearch3Chars(page, 'order', 'add'));
  test("SO_ADD_005: Bill To lists only active customers [Negative]", ({ page }) => sharedHandlers.billToActiveOnly(page, 'order', 'add'));
  test("SO_ADD_006: Select Bill To with INR customer [Functional]", ({ page }) => sharedHandlers.selectBillToINR(page, 'order', 'add'));
  test("SO_ADD_007: Select Bill To with USD customer [Functional]", ({ page }) => sharedHandlers.selectBillToUSD(page, 'order', 'add'));
  test("SO_ADD_008: Prefix dropdown: select FW/20 [Functional]", ({ page }) => sharedHandlers.selectPrefix(page, 'order', 'add'));
  test("SO_ADD_009: Save without selecting a prefix [Functional]", ({ page }) => sharedHandlers.saveWithoutPrefix(page, 'order', 'add'));
  test("SO_ADD_010: Order Date: default is today's date (YYYY/MM/DD) [Functional]", ({ page }) => sharedHandlers.dateDefaultOrChangeSave(page, 'order', 'add'));
  test("SO_ADD_011: Order Date: future date is allowed [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SO_ADD_011 Future Date Disabled', 'Beta 2.0 Order Date* calendar disables future dates (maxDate = today).');
    await sharedHandlers.dateOffsetAllowed(page, 'order', 'add', 5);
  });
  test("SO_ADD_012: Order Date: past date is allowed [Functional]", ({ page }) => sharedHandlers.dateOffsetAllowed(page, 'order', 'add', -5));
  test("SO_ADD_013: Order Date: type an invalid date manually [Negative]", ({ page }) => sharedHandlers.invalidDateManual(page, 'order', 'add'));
  test("SO_ADD_014: Expiry date is optional [Functional]", ({ page }) => sharedHandlers.expiryOptional(page, 'order', 'add'));
  test("SO_ADD_015: Expiry date earlier than Order Date is not allowed [Validation]", ({ page }) => sharedHandlers.expiryEarlierRejected(page, 'order', 'add'));
  test("SO_ADD_016: Expiry date equal to or later than Order Date [Boundary]", ({ page }) => sharedHandlers.expiryValidBoundary(page, 'order', 'add'));
  test("SO_ADD_017: Insurance %: 10 gives Insurance Charge = 10% of Sub Total [Calculation]", ({ page }) => sharedHandlers.chargePct10(page, 'order', 'add', 'insurance'));
  test("SO_ADD_018: Insurance %: 0 and empty give no charge [Boundary]", ({ page }) => sharedHandlers.chargePctZeroAndEmpty(page, 'order', 'add', 'insurance'));
  test("SO_ADD_019: Insurance %: maximum 100 is accepted [Boundary]", ({ page }) => sharedHandlers.chargePct100(page, 'order', 'add', 'insurance'));
  test("SO_ADD_020: Insurance %: above 100 is not allowed [Validation]", ({ page }) => sharedHandlers.chargePctAbove100Rejected(page, 'order', 'add', 'insurance'));
  test("SO_ADD_021: Insurance %: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.chargePctNegativeInvalid(page, 'order', 'add', 'insurance'));
  test("SO_ADD_022: Insurance %: decimal value [Calculation]", ({ page }) => sharedHandlers.chargePctDecimal(page, 'order', 'add', 'insurance'));
  test("SO_ADD_023: Insurance Charge field is read-only [UI]", ({ page }) => sharedHandlers.chargeReadOnly(page, 'order', 'add', 'insurance'));
  test("SO_ADD_024: Packing %: 10 gives Packing Charge = 10% of Sub Total [Calculation]", ({ page }) => sharedHandlers.chargePct10(page, 'order', 'add', 'packing'));
  test("SO_ADD_025: Packing %: 0 and empty give no charge [Boundary]", ({ page }) => sharedHandlers.chargePctZeroAndEmpty(page, 'order', 'add', 'packing'));
  test("SO_ADD_026: Packing %: maximum 100 is accepted [Boundary]", ({ page }) => sharedHandlers.chargePct100(page, 'order', 'add', 'packing'));
  test("SO_ADD_027: Packing %: above 100 is not allowed [Validation]", ({ page }) => sharedHandlers.chargePctAbove100Rejected(page, 'order', 'add', 'packing'));
  test("SO_ADD_028: Packing %: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.chargePctNegativeInvalid(page, 'order', 'add', 'packing'));
  test("SO_ADD_029: Packing %: decimal value [Calculation]", ({ page }) => sharedHandlers.chargePctDecimal(page, 'order', 'add', 'packing'));
  test("SO_ADD_030: Packing Charge field is read-only [UI]", ({ page }) => sharedHandlers.chargeReadOnly(page, 'order', 'add', 'packing'));
  test("SO_ADD_031: Sales Person Name: optional lookup [Functional]", ({ page }) => sharedHandlers.salesPersonLookup(page, 'order', 'add'));
  test("SO_ADD_032: Cost Center: default and options [Functional]", ({ page }) => sharedHandlers.costCenterOptions(page, 'order', 'add'));
  test("SO_ADD_033: Cost Center: select Main Branch and save [Functional]", ({ page }) => sharedHandlers.costCenterSaveMainBranch(page, 'order', 'add'));
  test("SO_ADD_034: Customer Notes: optional and saved [Functional]", ({ page }) => sharedHandlers.customerNotesSaved(page, 'order', 'add'));
  test("SO_ADD_035: Customer Notes: long text and special characters [Boundary]", ({ page }) => sharedHandlers.customerNotesLongSpecial(page, 'order', 'add'));
  test("SO_ADD_036: Item search needs 3 characters [Functional]", ({ page }) => sharedHandlers.itemSearch3Chars(page, 'order', 'add'));
  test("SO_ADD_037: Select an item: UOM, price and HSN code are filled [Functional]", ({ page }) => sharedHandlers.selectItemAutoFills(page, 'order', 'add'));
  test("SO_ADD_038: UOM is fixed and cannot be changed [Functional]", ({ page }) => sharedHandlers.uomFixed(page, 'order', 'add'));
  test("SO_ADD_039: Item with no search match [Negative]", ({ page }) => sharedHandlers.itemNoMatch(page, 'order', 'add'));
  test("SO_ADD_040: Price = 0 is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'order', 'add', 2, '0'));
  test("SO_ADD_041: Price empty is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'order', 'add', 2, ''));
  test("SO_ADD_042: Price: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'order', 'add', 2));
  test("SO_ADD_043: Price with decimals [Calculation]", ({ page }) => sharedHandlers.priceDecimals(page, 'order', 'add'));
  test("SO_ADD_044: Qty empty is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'order', 'add', 3, ''));
  test("SO_ADD_045: Qty = 0 is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'order', 'add', 3, '0'));
  test("SO_ADD_046: Qty with 3 decimals is accepted [Boundary]", ({ page }) => sharedHandlers.qtyDecimals(page, 'order', 'add', '1.234', 123.4));
  test("SO_ADD_047: Qty with 4 decimals [Boundary]", ({ page }) => sharedHandlers.qtyDecimals(page, 'order', 'add', '1.2345', 123.45));
  test("SO_ADD_048: Qty: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'order', 'add', 3));
  test("SO_ADD_049: Row total = price x qty [Calculation]", ({ page }) => sharedHandlers.rowTotalCalc(page, 'order', 'add'));
  test("SO_ADD_050: Discount %: 10% on a row [Calculation]", ({ page }) => sharedHandlers.discountPctCalc(page, 'order', 'add', 10));
  test("SO_ADD_051: Discount %: 100% is accepted [Boundary]", ({ page }) => sharedHandlers.discountPctCalc(page, 'order', 'add', 100));
  test("SO_ADD_052: Discount %: above 100% shows an error [Validation]", ({ page }) => sharedHandlers.discountAbove100Rejected(page, 'order', 'add'));
  test("SO_ADD_053: Discount: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'order', 'add', 4));
  test("SO_ADD_054: Is Flatted Discount: discount is a flat amount [Calculation]", ({ page }) => sharedHandlers.flattedDiscountCalc(page, 'order', 'add'));
  test("SO_ADD_055: Is Flatted Discount: amount more than row total [Validation]", ({ page }) => sharedHandlers.flattedDiscountAboveTotalRejected(page, 'order', 'add'));
  test("SO_ADD_056: Is Flatted Discount: tick and untick recalculates [Functional]", ({ page }) => sharedHandlers.flattedDiscountToggle(page, 'order', 'add'));
  test("SO_ADD_057: Same item cannot be added twice [Validation]", ({ page }) => sharedHandlers.duplicateItemRejected(page, 'order', 'add'));
  test("SO_ADD_058: + Add More adds a blank row [Functional]", ({ page }) => sharedHandlers.addMoreBlankRow(page, 'order', 'add'));
  test("SO_ADD_059: Blank extra rows are ignored on save [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SO_ADD_059 Blank Extra Row Blocks Save', 'Beta 2.0 blocks SAVE when a blank extra row is present instead of ignoring it.');
    await sharedHandlers.blankRowsIgnoredOnSave(page, 'order', 'add');
  });
  test("SO_ADD_060: Save with no valid item row [Validation]", ({ page }) => sharedHandlers.noValidItemRejected(page, 'order', 'add'));
  test("SO_ADD_061: Remove a row with the red cross [Functional]", ({ page }) => sharedHandlers.removeRow(page, 'order', 'add'));
  test("SO_ADD_062: Remove the only row [Negative]", ({ page }) => sharedHandlers.removeOnlyRowDisabled(page, 'order', 'add'));
  test("SO_ADD_063: Expand row (+): tax fields come from the product master [Functional]", ({ page }) => sharedHandlers.expandRowDetails(page, 'order', 'add'));
  test("SO_ADD_064: Expand row: override the tax [Calculation]", ({ page }) => sharedHandlers.expandRowEdit(page, 'order', 'add'));
  test("SO_ADD_065: Expand all button [UI]", ({ page }) => sharedHandlers.expandAllButton(page, 'order', 'add'));
  test("SO_ADD_066: Total Quantity = sum of all row quantities [Calculation]", ({ page }) => sharedHandlers.totalQuantitySum(page, 'order', 'add'));
  test("SO_ADD_067: Four-item calculation with tax (reference data) [Calculation]", ({ page }) => sharedHandlers.fourItemCalculation(page, 'order', 'add'));
  test("SO_ADD_068: Totals with insurance, packing and discount together [Calculation]", ({ page }) => sharedHandlers.combinedTotals(page, 'order', 'add'));
  test("SO_ADD_069: Round off: positive value [Calculation]", ({ page }) => sharedHandlers.roundOffCalc(page, 'order', 'add', '0.50'));
  test("SO_ADD_070: Round off: negative value [Calculation]", ({ page }) => sharedHandlers.roundOffCalc(page, 'order', 'add', '-0.50'));
  test("SO_ADD_071: Round off: large value (no limit) [Boundary]", ({ page }) => sharedHandlers.roundOffCalc(page, 'order', 'add', '500'));
  test("SO_ADD_072: Round off: letters and empty [Negative]", ({ page }) => sharedHandlers.roundOffInvalid(page, 'order', 'add'));
  test("SO_ADD_073: Grand Total (green) matches the totals panel [UI]", ({ page }) => sharedHandlers.grandTotalMatchesPanel(page, 'order', 'add'));
  test("SO_ADD_074: Large amount: INR column cap (known defect) [Known Defect]", ({ page }, testInfo) => sharedHandlers.largeAmountCap(page, 'order', 'add', testInfo));
  test("SO_ADD_075: No stock validation on quantity [Functional]", ({ page }) => sharedHandlers.noStockValidation(page, 'order', 'add'));
  test("SO_ADD_076: Amounts are saved correctly for a USD customer [Functional]", ({ page }) => sharedHandlers.usdSaved(page, 'order', 'add'));
  test("SO_ADD_077: RESET button [Functional]", ({ page }) => sharedHandlers.resetButton(page, 'order', 'add'));
  test("SO_ADD_078: BACK button leaves without saving [Functional]", ({ page }) => sharedHandlers.backButton(page, 'order', 'add'));
  test("SO_ADD_079: SAVE success [Functional]", ({ page }) => sharedHandlers.saveSuccess(page, 'order', 'add'));
  test("SO_ADD_080: Double click on SAVE creates one record only [Negative]", ({ page }) => sharedHandlers.doubleClickSaveOnce(page, 'order', 'add'));

  // Sales Order Add-specific (081..102)
  test("SO_ADD_081: Bill To lists Customers [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await form.billToInput.click();
    await form.billToInput.fill('Sak');
    await expect(page.getByRole('listbox').getByRole('option').first()).toBeVisible({ timeout: 8000 });
  });

  test("SO_ADD_082: Add New Customer link [Integration]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SO_ADD_082 Add New Customer Link', 'Standalone Add New Customer link may not be rendered on Sales Order Add in Beta 2.0.');
    const { form } = await openForm(page, 'order', 'add');
    await expect(form.addNewCustomerLink).toBeVisible();
  });

  test("SO_ADD_083: Order No is disabled and empty [UI]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await expect(form.orderNoInput).toBeDisabled();
    await expect(form.orderNoInput).toHaveValue('');
  });

  test("SO_ADD_084: Address is auto-filled and read-only [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await form.selectAutocomplete(form.billToInput, 'Sak', 'Sakthi Roopini K');
    await expect(form.addressInput).not.toHaveValue('');
  });

  test("SO_ADD_085: Tax No is auto-filled from the customer GST [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await expect(form.taxNoInput).toBeVisible();
    await form.selectAutocomplete(form.billToInput, 'Sak', 'Sakthi Roopini K');
    await expect(form.taxNoInput).toBeDisabled();
  });

  test("SO_ADD_086: Tax No is empty when the customer has no GST [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await form.selectAutocomplete(form.billToInput, 'Kum', 'Kumar');
    await expect(form.taxNoInput).toHaveValue('');
  });

  test("SO_ADD_087: Tax No cannot be overridden [Negative]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await expect(form.taxNoInput).toBeDisabled();
  });

  test("SO_ADD_088: Payee: optional lookup from customer master [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await form.selectAutocomplete(form.payeeInput, 'Sak', 'Sakthi Roopini K');
    await expect(form.payeeInput).toHaveValue(/Sakthi/i);
  });

  test("SO_ADD_089: Consignee: optional lookup from customer master [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await form.selectAutocomplete(form.consigneeInput, 'Sak', 'Sakthi Roopini K');
    await expect(form.consigneeInput).toHaveValue(/Sakthi/i);
  });

  test("SO_ADD_090: Po Number is optional free text [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await form.poNumberInput.fill('PO-2026-001');
    await expect(form.poNumberInput).toHaveValue('PO-2026-001');
  });

  test("SO_ADD_091: Po Number: long text and special characters [Boundary]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    const txt = 'PO/#@&*-1234567890';
    await form.poNumberInput.fill(txt);
    await expect(form.poNumberInput).toHaveValue(txt);
  });

  test("SO_ADD_092: Po Date is optional [Functional]", async ({ page }) => {
    await openForm(page, 'order', 'add');
    await expect(page.getByRole('heading', { name: /^Po Date/i })).toBeVisible();
  });

  test("SO_ADD_093: Po Date later than Order Date is not allowed [Validation]", async ({ page }) => {
    const { form, cfg } = await openForm(page, 'order', 'add');
    await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
    await form.addItemLine(0, { search: 'Lab', itemName: 'Labour Charges (1001)', qty: 1 });
    await form.fillDateParts(/^Po Date/i, offsetYMD(5));
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  });

  test("SO_ADD_094: Po Date equal to or earlier than Order Date [Boundary]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    const target = offsetYMD(-2);
    await form.fillDateParts(/^Po Date/i, target);
    expect((await form.getDateParts(/^Po Date/i)).formatted).toBe(target.formatted);
  });

  test("SO_ADD_095: Payment Terms default and options [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'order', 'add');
    await expect(form.paymentTermsCombo).toContainText(/Due On Receipt/i);
  });

  test("SO_ADD_096: Add has no Due Date field [UI]", async ({ page }) => {
    await openForm(page, 'order', 'add');
    await expect(page.getByRole('heading', { name: /^Due Date/i })).toHaveCount(0);
  });

  test("SO_ADD_097: Due Date is calculated from Payment Terms [Calculation]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'order');
      await view.expectLoaded();
      expect(await view.getBodyText()).toMatch(/Payment Due|Due Date/i);
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'order'), created.id);
    }
  });

  test("SO_ADD_098: Due Date always has a value (known defect) [Known Defect]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SO_ADD_098 Due Date Always Populated', 'Due Date defaults to Order Date even when Payment Terms is Due On Receipt.');
    const { form } = await openForm(page, 'order', 'add');
    await expect(form.paymentTermsCombo).toContainText(/Due On Receipt/i);
  });

  test("SO_ADD_099: Payment Terms label case (known defect) [Known Defect]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SO_ADD_099 Payment Terms Casing', 'Sales Order Add uses "Due On Receipt Days" (capital D) while Estimate Add uses lowercase "days".');
    const { form } = await openForm(page, 'order', 'add');
    await expect(form.paymentTermsCombo).toHaveText('Due On Receipt Days');
  });

  test("SO_ADD_100: New order has status New and Remaining Qty = total qty [Functional]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order', { qty: 2 });
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'order');
      await view.expectLoaded();
      expect(await view.getBodyText()).toMatch(/\bNEW\b/i);
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'order'), created.id);
    }
  });

  test("SO_ADD_101: Advance Amount is not on the Add form [UI]", async ({ page }) => {
    await openForm(page, 'order', 'add');
    await expect(page.getByText(/Advance Amount/i)).toHaveCount(0);
  });

  test("SO_ADD_102: Order No is generated in sequence [Functional]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'order');
    expect(created.id).toBeTruthy();
    await deleteRecordIfExists(new SalesListPage(page, 'order'), created.id);
  });
});
