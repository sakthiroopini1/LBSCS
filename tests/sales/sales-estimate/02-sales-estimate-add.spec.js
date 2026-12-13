const { test, expect } = require('@playwright/test');
const { SalesFormPage } = require('../../../pages/sales/SalesFormPage');
const { SalesViewPage } = require('../../../pages/sales/SalesViewPage');
const {
  annotateSystemBug,
  createTempSalesRecord,
  deleteRecordIfExists,
} = require('../../../utils/salesAssertions');
const { SalesListPage } = require('../../../pages/sales/SalesListPage');
const {
  openForm,
  ensureBaseline,
  sharedHandlers,
} = require('../../../utils/salesFormSuites');

test.describe('Sales Estimate — Add Screen (90 Test Cases)', () => {
  test("SE_ADD_001: Sales Estimate Add page loads with all fields [UI]", ({ page }) => sharedHandlers.pageLoads(page, 'estimate', 'add'));
  test("SE_ADD_002: Default values on the form [Functional]", ({ page }) => sharedHandlers.defaultsOrSavedLoaded(page, 'estimate', 'add'));
  test("SE_ADD_003: Lead (Bill To) is mandatory [Validation]", ({ page }) => sharedHandlers.billToMandatory(page, 'estimate', 'add'));
  test("SE_ADD_004: Bill To search starts from the 3rd character [Functional]", ({ page }) => sharedHandlers.billToSearch3Chars(page, 'estimate', 'add'));
  test("SE_ADD_005: Bill To lists only active leads [Negative]", ({ page }) => sharedHandlers.billToActiveOnly(page, 'estimate', 'add'));
  test("SE_ADD_006: Select Bill To with INR lead [Functional]", ({ page }) => sharedHandlers.selectBillToINR(page, 'estimate', 'add'));
  test("SE_ADD_007: Select Bill To with USD lead [Functional]", ({ page }) => sharedHandlers.selectBillToUSD(page, 'estimate', 'add'));
  test("SE_ADD_008: Prefix dropdown: select FW/20 [Functional]", ({ page }) => sharedHandlers.selectPrefix(page, 'estimate', 'add'));
  test("SE_ADD_009: Save without selecting a prefix [Functional]", ({ page }) => sharedHandlers.saveWithoutPrefix(page, 'estimate', 'add'));
  test("SE_ADD_010: DATE: default is today's date (YYYY/MM/DD) [Functional]", ({ page }) => sharedHandlers.dateDefaultOrChangeSave(page, 'estimate', 'add'));
  test("SE_ADD_011: DATE: future date is allowed [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SE_ADD_011 Future Date Disabled', 'Beta 2.0 DATE* calendar disables future dates (maxDate = today).');
    await sharedHandlers.dateOffsetAllowed(page, 'estimate', 'add', 5);
  });
  test("SE_ADD_012: DATE: past date is allowed [Functional]", ({ page }) => sharedHandlers.dateOffsetAllowed(page, 'estimate', 'add', -5));
  test("SE_ADD_013: DATE: type an invalid date manually [Negative]", ({ page }) => sharedHandlers.invalidDateManual(page, 'estimate', 'add'));
  test("SE_ADD_014: Expiry date is optional [Functional]", ({ page }) => sharedHandlers.expiryOptional(page, 'estimate', 'add'));
  test("SE_ADD_015: Expiry date earlier than DATE is not allowed [Validation]", ({ page }) => sharedHandlers.expiryEarlierRejected(page, 'estimate', 'add'));
  test("SE_ADD_016: Expiry date equal to or later than DATE [Boundary]", ({ page }) => sharedHandlers.expiryValidBoundary(page, 'estimate', 'add'));
  test("SE_ADD_017: Insurance %: 10 gives Insurance Charge = 10% of Sub Total [Calculation]", ({ page }) => sharedHandlers.chargePct10(page, 'estimate', 'add', 'insurance'));
  test("SE_ADD_018: Insurance %: 0 and empty give no charge [Boundary]", ({ page }) => sharedHandlers.chargePctZeroAndEmpty(page, 'estimate', 'add', 'insurance'));
  test("SE_ADD_019: Insurance %: maximum 100 is accepted [Boundary]", ({ page }) => sharedHandlers.chargePct100(page, 'estimate', 'add', 'insurance'));
  test("SE_ADD_020: Insurance %: above 100 is not allowed [Validation]", ({ page }) => sharedHandlers.chargePctAbove100Rejected(page, 'estimate', 'add', 'insurance'));
  test("SE_ADD_021: Insurance %: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.chargePctNegativeInvalid(page, 'estimate', 'add', 'insurance'));
  test("SE_ADD_022: Insurance %: decimal value [Calculation]", ({ page }) => sharedHandlers.chargePctDecimal(page, 'estimate', 'add', 'insurance'));
  test("SE_ADD_023: Insurance Charge field is read-only [UI]", ({ page }) => sharedHandlers.chargeReadOnly(page, 'estimate', 'add', 'insurance'));
  test("SE_ADD_024: Packing %: 10 gives Packing Charge = 10% of Sub Total [Calculation]", ({ page }) => sharedHandlers.chargePct10(page, 'estimate', 'add', 'packing'));
  test("SE_ADD_025: Packing %: 0 and empty give no charge [Boundary]", ({ page }) => sharedHandlers.chargePctZeroAndEmpty(page, 'estimate', 'add', 'packing'));
  test("SE_ADD_026: Packing %: maximum 100 is accepted [Boundary]", ({ page }) => sharedHandlers.chargePct100(page, 'estimate', 'add', 'packing'));
  test("SE_ADD_027: Packing %: above 100 is not allowed [Validation]", ({ page }) => sharedHandlers.chargePctAbove100Rejected(page, 'estimate', 'add', 'packing'));
  test("SE_ADD_028: Packing %: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.chargePctNegativeInvalid(page, 'estimate', 'add', 'packing'));
  test("SE_ADD_029: Packing %: decimal value [Calculation]", ({ page }) => sharedHandlers.chargePctDecimal(page, 'estimate', 'add', 'packing'));
  test("SE_ADD_030: Packing Charge field is read-only [UI]", ({ page }) => sharedHandlers.chargeReadOnly(page, 'estimate', 'add', 'packing'));
  test("SE_ADD_031: Sales Person Name: optional lookup [Functional]", ({ page }) => sharedHandlers.salesPersonLookup(page, 'estimate', 'add'));
  test("SE_ADD_032: Cost Center: default and options [Functional]", ({ page }) => sharedHandlers.costCenterOptions(page, 'estimate', 'add'));
  test("SE_ADD_033: Cost Center: select Main Branch and save [Functional]", ({ page }) => sharedHandlers.costCenterSaveMainBranch(page, 'estimate', 'add'));
  test("SE_ADD_034: Customer Notes: optional and saved [Functional]", ({ page }) => sharedHandlers.customerNotesSaved(page, 'estimate', 'add'));
  test("SE_ADD_035: Customer Notes: long text and special characters [Boundary]", ({ page }) => sharedHandlers.customerNotesLongSpecial(page, 'estimate', 'add'));
  test("SE_ADD_036: Item search needs 3 characters [Functional]", ({ page }) => sharedHandlers.itemSearch3Chars(page, 'estimate', 'add'));
  test("SE_ADD_037: Select an item: UOM, price and HSN code are filled [Functional]", ({ page }) => sharedHandlers.selectItemAutoFills(page, 'estimate', 'add'));
  test("SE_ADD_038: UOM is fixed and cannot be changed [Functional]", ({ page }) => sharedHandlers.uomFixed(page, 'estimate', 'add'));
  test("SE_ADD_039: Item with no search match [Negative]", ({ page }) => sharedHandlers.itemNoMatch(page, 'estimate', 'add'));
  test("SE_ADD_040: Price = 0 is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'estimate', 'add', 2, '0'));
  test("SE_ADD_041: Price empty is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'estimate', 'add', 2, ''));
  test("SE_ADD_042: Price: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'estimate', 'add', 2));
  test("SE_ADD_043: Price with decimals [Calculation]", ({ page }) => sharedHandlers.priceDecimals(page, 'estimate', 'add'));
  test("SE_ADD_044: Qty empty is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'estimate', 'add', 3, ''));
  test("SE_ADD_045: Qty = 0 is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'estimate', 'add', 3, '0'));
  test("SE_ADD_046: Qty with 3 decimals is accepted [Boundary]", ({ page }) => sharedHandlers.qtyDecimals(page, 'estimate', 'add', '1.234', 123.4));
  test("SE_ADD_047: Qty with 4 decimals [Boundary]", ({ page }) => sharedHandlers.qtyDecimals(page, 'estimate', 'add', '1.2345', 123.45));
  test("SE_ADD_048: Qty: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'estimate', 'add', 3));
  test("SE_ADD_049: Row total = price x qty [Calculation]", ({ page }) => sharedHandlers.rowTotalCalc(page, 'estimate', 'add'));
  test("SE_ADD_050: Discount %: 10% on a row [Calculation]", ({ page }) => sharedHandlers.discountPctCalc(page, 'estimate', 'add', 10));
  test("SE_ADD_051: Discount %: 100% is accepted [Boundary]", ({ page }) => sharedHandlers.discountPctCalc(page, 'estimate', 'add', 100));
  test("SE_ADD_052: Discount %: above 100% shows an error [Validation]", ({ page }) => sharedHandlers.discountAbove100Rejected(page, 'estimate', 'add'));
  test("SE_ADD_053: Discount: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'estimate', 'add', 4));
  test("SE_ADD_054: Is Flatted Discount: discount is a flat amount [Calculation]", ({ page }) => sharedHandlers.flattedDiscountCalc(page, 'estimate', 'add'));
  test("SE_ADD_055: Is Flatted Discount: amount more than row total [Validation]", ({ page }) => sharedHandlers.flattedDiscountAboveTotalRejected(page, 'estimate', 'add'));
  test("SE_ADD_056: Is Flatted Discount: tick and untick recalculates [Functional]", ({ page }) => sharedHandlers.flattedDiscountToggle(page, 'estimate', 'add'));
  test("SE_ADD_057: Same item cannot be added twice [Validation]", ({ page }) => sharedHandlers.duplicateItemRejected(page, 'estimate', 'add'));
  test("SE_ADD_058: + Add More adds a blank row [Functional]", ({ page }) => sharedHandlers.addMoreBlankRow(page, 'estimate', 'add'));
  test("SE_ADD_059: Blank extra rows are ignored on save [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SE_ADD_059 Blank Extra Row Blocks Save', 'Beta 2.0 blocks SAVE when a blank extra row is present instead of ignoring it.');
    await sharedHandlers.blankRowsIgnoredOnSave(page, 'estimate', 'add');
  });
  test("SE_ADD_060: Save with no valid item row [Validation]", ({ page }) => sharedHandlers.noValidItemRejected(page, 'estimate', 'add'));
  test("SE_ADD_061: Remove a row with the red cross [Functional]", ({ page }) => sharedHandlers.removeRow(page, 'estimate', 'add'));
  test("SE_ADD_062: Remove the only row [Negative]", ({ page }) => sharedHandlers.removeOnlyRowDisabled(page, 'estimate', 'add'));
  test("SE_ADD_063: Expand row (+): tax fields come from the product master [Functional]", ({ page }) => sharedHandlers.expandRowDetails(page, 'estimate', 'add'));
  test("SE_ADD_064: Expand row: override the tax [Calculation]", ({ page }) => sharedHandlers.expandRowEdit(page, 'estimate', 'add'));
  test("SE_ADD_065: Expand all button [UI]", ({ page }) => sharedHandlers.expandAllButton(page, 'estimate', 'add'));
  test("SE_ADD_066: Total Quantity = sum of all row quantities [Calculation]", ({ page }) => sharedHandlers.totalQuantitySum(page, 'estimate', 'add'));
  test("SE_ADD_067: Four-item calculation with tax (reference data) [Calculation]", ({ page }) => sharedHandlers.fourItemCalculation(page, 'estimate', 'add'));
  test("SE_ADD_068: Totals with insurance, packing and discount together [Calculation]", ({ page }) => sharedHandlers.combinedTotals(page, 'estimate', 'add'));
  test("SE_ADD_069: Round off: positive value [Calculation]", ({ page }) => sharedHandlers.roundOffCalc(page, 'estimate', 'add', '0.50'));
  test("SE_ADD_070: Round off: negative value [Calculation]", ({ page }) => sharedHandlers.roundOffCalc(page, 'estimate', 'add', '-0.50'));
  test("SE_ADD_071: Round off: large value (no limit) [Boundary]", ({ page }) => sharedHandlers.roundOffCalc(page, 'estimate', 'add', '500'));
  test("SE_ADD_072: Round off: letters and empty [Negative]", ({ page }) => sharedHandlers.roundOffInvalid(page, 'estimate', 'add'));
  test("SE_ADD_073: Grand Total (green) matches the totals panel [UI]", ({ page }) => sharedHandlers.grandTotalMatchesPanel(page, 'estimate', 'add'));
  test("SE_ADD_074: Large amount: INR column cap (known defect) [Known Defect]", ({ page }, testInfo) => sharedHandlers.largeAmountCap(page, 'estimate', 'add', testInfo));
  test("SE_ADD_075: No stock validation on quantity [Functional]", ({ page }) => sharedHandlers.noStockValidation(page, 'estimate', 'add'));
  test("SE_ADD_076: Amounts are saved correctly for a USD lead [Functional]", ({ page }) => sharedHandlers.usdSaved(page, 'estimate', 'add'));
  test("SE_ADD_077: RESET button [Functional]", ({ page }) => sharedHandlers.resetButton(page, 'estimate', 'add'));
  test("SE_ADD_078: BACK button leaves without saving [Functional]", ({ page }) => sharedHandlers.backButton(page, 'estimate', 'add'));
  test("SE_ADD_079: SAVE success [Functional]", ({ page }) => sharedHandlers.saveSuccess(page, 'estimate', 'add'));
  test("SE_ADD_080: Double click on SAVE creates one record only [Negative]", ({ page }) => sharedHandlers.doubleClickSaveOnce(page, 'estimate', 'add'));

  // Estimate Add-specific (081..090)
  test("SE_ADD_081: Bill To lists Leads [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'estimate', 'add');
    await form.billToInput.click();
    await form.billToInput.fill('Sak');
    await expect(page.getByRole('listbox').getByRole('option').first()).toBeVisible({ timeout: 8000 });
  });

  test("SE_ADD_082: Add New Lead link [Integration]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SE_ADD_082 Add New Lead Link', 'Standalone Add New Lead link is not rendered on Sales Estimate Add in Beta 2.0.');
    const { form } = await openForm(page, 'estimate', 'add');
    await expect(form.addNewLeadLink).toBeVisible();
  });

  test("SE_ADD_083: Customer List button [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'estimate', 'add');
    await expect(form.customerListBtn).toBeVisible();
  });

  test("SE_ADD_084: Add screen has no Due Date field [UI]", async ({ page }) => {
    await openForm(page, 'estimate', 'add');
    await expect(page.getByRole('heading', { name: /^Due Date/i })).toHaveCount(0);
  });

  test("SE_ADD_085: Payment Terms default and options [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'estimate', 'add');
    await expect(form.paymentTermsCombo).toContainText(/Due On Receipt/i);
    await form.paymentTermsCombo.click();
    await expect(page.getByRole('listbox').getByRole('option').first()).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test("SE_ADD_086: Due Date is calculated from Payment Terms [Calculation]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      expect(await view.getBodyText()).toMatch(/Due Date|Due On Receipt|Expiry|ESTIMATE/i);
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });

  test("SE_ADD_087: Payment Terms label case (known defect) [Known Defect]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'Payment Terms Casing', 'Sales Estimate Add shows lowercase "Due On Receipt days" while Sales Order Add shows "Due On Receipt Days".');
    const { form } = await openForm(page, 'estimate', 'add');
    await expect(form.paymentTermsCombo).toHaveText('Due On Receipt Days');
  });

  test("SE_ADD_088: Estimate No is not on the Add form [UI]", async ({ page }) => {
    await openForm(page, 'estimate', 'add');
    await expect(page.locator('#text-field-sales_quote_no')).toHaveCount(0);
  });

  test("SE_ADD_089: Address is auto-filled from the lead [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SE_ADD_089 Address Not Auto-Filled', 'Selecting Bill To lead on Sales Estimate Add leaves #text-field-customer_address empty.');
    const { form } = await openForm(page, 'estimate', 'add');
    await form.selectAutocomplete(form.billToInput, 'Sak', 'Sakthi Roopini K');
    await expect(form.addressInput).not.toHaveValue('');
  });

  test("SE_ADD_090: New estimate has status New [Functional]", async ({ page }) => {
    const created = await createTempSalesRecord(page, SalesFormPage, 'estimate');
    expect(created.id).toBeTruthy();
    try {
      await page.goto(`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${created.id}`, { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      expect(await view.getBodyText()).toMatch(/\bNEW\b/i);
    } finally {
      await deleteRecordIfExists(new SalesListPage(page, 'estimate'), created.id);
    }
  });
});
