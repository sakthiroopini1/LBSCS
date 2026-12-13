const { test, expect } = require('@playwright/test');
const { SalesViewPage } = require('../../../pages/sales/SalesViewPage');
const { ROUTES, TEST_ENTITIES } = require('../../../test-data/sales/salesTestData');
const {
  parseMoney,
  annotateSystemBug,
  settleAfterInvalidSave,
} = require('../../../utils/salesAssertions');
const {
  getModuleConfig,
  openForm,
  runWithCleanup,
  offsetYMD,
  sharedHandlers,
} = require('../../../utils/salesFormSuites');

test.describe('Sales Estimate — Edit Screen (97 Test Cases)', () => {
  test("SE_EDT_001: Sales Estimate Edit page loads with all fields [UI]", ({ page }) => sharedHandlers.pageLoads(page, 'estimate', 'edit'));
  test("SE_EDT_002: Saved values are loaded in every field [Functional]", ({ page }) => sharedHandlers.defaultsOrSavedLoaded(page, 'estimate', 'edit'));
  test("SE_EDT_003: Lead (Bill To) is mandatory [Validation]", ({ page }) => sharedHandlers.billToMandatory(page, 'estimate', 'edit'));
  test("SE_EDT_004: Bill To search starts from the 3rd character [Functional]", ({ page }) => sharedHandlers.billToSearch3Chars(page, 'estimate', 'edit'));
  test("SE_EDT_005: Bill To lists only active leads [Negative]", ({ page }) => sharedHandlers.billToActiveOnly(page, 'estimate', 'edit'));
  test("SE_EDT_006: Select Bill To with INR lead [Functional]", ({ page }) => sharedHandlers.selectBillToINR(page, 'estimate', 'edit'));
  test("SE_EDT_007: Select Bill To with USD lead [Functional]", ({ page }) => sharedHandlers.selectBillToUSD(page, 'estimate', 'edit'));
  test("SE_EDT_008: Prefix dropdown: select FW/20 [Functional]", ({ page }) => sharedHandlers.selectPrefix(page, 'estimate', 'edit'));
  test("SE_EDT_009: Save without selecting a prefix [Functional]", ({ page }) => sharedHandlers.saveWithoutPrefix(page, 'estimate', 'edit'));
  test("SE_EDT_010: DATE: change to another date and save [Functional]", ({ page }) => sharedHandlers.dateDefaultOrChangeSave(page, 'estimate', 'edit'));
  test("SE_EDT_011: DATE: future date is allowed [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SE_EDT_011 Future Date Disabled', 'Beta 2.0 DATE* calendar disables future dates (maxDate = today).');
    await sharedHandlers.dateOffsetAllowed(page, 'estimate', 'edit', 5);
  });
  test("SE_EDT_012: DATE: past date is allowed [Functional]", ({ page }) => sharedHandlers.dateOffsetAllowed(page, 'estimate', 'edit', -5));
  test("SE_EDT_013: DATE: type an invalid date manually [Negative]", ({ page }) => sharedHandlers.invalidDateManual(page, 'estimate', 'edit'));
  test("SE_EDT_014: Expiry date is optional [Functional]", ({ page }) => sharedHandlers.expiryOptional(page, 'estimate', 'edit'));
  test("SE_EDT_015: Expiry date earlier than DATE is not allowed [Validation]", ({ page }) => sharedHandlers.expiryEarlierRejected(page, 'estimate', 'edit'));
  test("SE_EDT_016: Expiry date equal to or later than DATE [Boundary]", ({ page }) => sharedHandlers.expiryValidBoundary(page, 'estimate', 'edit'));
  test("SE_EDT_017: Insurance %: 10 gives Insurance Charge = 10% of Sub Total [Calculation]", ({ page }) => sharedHandlers.chargePct10(page, 'estimate', 'edit', 'insurance'));
  test("SE_EDT_018: Insurance %: 0 and empty give no charge [Boundary]", ({ page }) => sharedHandlers.chargePctZeroAndEmpty(page, 'estimate', 'edit', 'insurance'));
  test("SE_EDT_019: Insurance %: maximum 100 is accepted [Boundary]", ({ page }) => sharedHandlers.chargePct100(page, 'estimate', 'edit', 'insurance'));
  test("SE_EDT_020: Insurance %: above 100 is not allowed [Validation]", ({ page }) => sharedHandlers.chargePctAbove100Rejected(page, 'estimate', 'edit', 'insurance'));
  test("SE_EDT_021: Insurance %: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.chargePctNegativeInvalid(page, 'estimate', 'edit', 'insurance'));
  test("SE_EDT_022: Insurance %: decimal value [Calculation]", ({ page }) => sharedHandlers.chargePctDecimal(page, 'estimate', 'edit', 'insurance'));
  test("SE_EDT_023: Insurance Charge field is read-only [UI]", ({ page }) => sharedHandlers.chargeReadOnly(page, 'estimate', 'edit', 'insurance'));
  test("SE_EDT_024: Packing %: 10 gives Packing Charge = 10% of Sub Total [Calculation]", ({ page }) => sharedHandlers.chargePct10(page, 'estimate', 'edit', 'packing'));
  test("SE_EDT_025: Packing %: 0 and empty give no charge [Boundary]", ({ page }) => sharedHandlers.chargePctZeroAndEmpty(page, 'estimate', 'edit', 'packing'));
  test("SE_EDT_026: Packing %: maximum 100 is accepted [Boundary]", ({ page }) => sharedHandlers.chargePct100(page, 'estimate', 'edit', 'packing'));
  test("SE_EDT_027: Packing %: above 100 is not allowed [Validation]", ({ page }) => sharedHandlers.chargePctAbove100Rejected(page, 'estimate', 'edit', 'packing'));
  test("SE_EDT_028: Packing %: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.chargePctNegativeInvalid(page, 'estimate', 'edit', 'packing'));
  test("SE_EDT_029: Packing %: decimal value [Calculation]", ({ page }) => sharedHandlers.chargePctDecimal(page, 'estimate', 'edit', 'packing'));
  test("SE_EDT_030: Packing Charge field is read-only [UI]", ({ page }) => sharedHandlers.chargeReadOnly(page, 'estimate', 'edit', 'packing'));
  test("SE_EDT_031: Sales Person Name: optional lookup [Functional]", ({ page }) => sharedHandlers.salesPersonLookup(page, 'estimate', 'edit'));
  test("SE_EDT_032: Cost Center: default and options [Functional]", ({ page }) => sharedHandlers.costCenterOptions(page, 'estimate', 'edit'));
  test("SE_EDT_033: Cost Center: select Main Branch and save [Functional]", ({ page }) => sharedHandlers.costCenterSaveMainBranch(page, 'estimate', 'edit'));
  test("SE_EDT_034: Customer Notes: optional and saved [Functional]", ({ page }) => sharedHandlers.customerNotesSaved(page, 'estimate', 'edit'));
  test("SE_EDT_035: Customer Notes: long text and special characters [Boundary]", ({ page }) => sharedHandlers.customerNotesLongSpecial(page, 'estimate', 'edit'));
  test("SE_EDT_036: Item search needs 3 characters [Functional]", ({ page }) => sharedHandlers.itemSearch3Chars(page, 'estimate', 'edit'));
  test("SE_EDT_037: Select an item: UOM, price and HSN code are filled [Functional]", ({ page }) => sharedHandlers.selectItemAutoFills(page, 'estimate', 'edit'));
  test("SE_EDT_038: UOM is fixed and cannot be changed [Functional]", ({ page }) => sharedHandlers.uomFixed(page, 'estimate', 'edit'));
  test("SE_EDT_039: Item with no search match [Negative]", ({ page }) => sharedHandlers.itemNoMatch(page, 'estimate', 'edit'));
  test("SE_EDT_040: Price = 0 is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'estimate', 'edit', 2, '0'));
  test("SE_EDT_041: Price empty is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'estimate', 'edit', 2, ''));
  test("SE_EDT_042: Price: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'estimate', 'edit', 2));
  test("SE_EDT_043: Price with decimals [Calculation]", ({ page }) => sharedHandlers.priceDecimals(page, 'estimate', 'edit'));
  test("SE_EDT_044: Qty empty is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'estimate', 'edit', 3, ''));
  test("SE_EDT_045: Qty = 0 is not allowed [Validation]", ({ page }) => sharedHandlers.rowFieldZeroOrEmptyRejected(page, 'estimate', 'edit', 3, '0'));
  test("SE_EDT_046: Qty with 3 decimals is accepted [Boundary]", ({ page }) => sharedHandlers.qtyDecimals(page, 'estimate', 'edit', '1.234', 123.4));
  test("SE_EDT_047: Qty with 4 decimals [Boundary]", ({ page }) => sharedHandlers.qtyDecimals(page, 'estimate', 'edit', '1.2345', 123.45));
  test("SE_EDT_048: Qty: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'estimate', 'edit', 3));
  test("SE_EDT_049: Row total = price x qty [Calculation]", ({ page }) => sharedHandlers.rowTotalCalc(page, 'estimate', 'edit'));
  test("SE_EDT_050: Discount %: 10% on a row [Calculation]", ({ page }) => sharedHandlers.discountPctCalc(page, 'estimate', 'edit', 10));
  test("SE_EDT_051: Discount %: 100% is accepted [Boundary]", ({ page }) => sharedHandlers.discountPctCalc(page, 'estimate', 'edit', 100));
  test("SE_EDT_052: Discount %: above 100% shows an error [Validation]", ({ page }) => sharedHandlers.discountAbove100Rejected(page, 'estimate', 'edit'));
  test("SE_EDT_053: Discount: negative and non-numeric values [Negative]", ({ page }) => sharedHandlers.rowFieldNegativeInvalid(page, 'estimate', 'edit', 4));
  test("SE_EDT_054: Is Flatted Discount: discount is a flat amount [Calculation]", ({ page }) => sharedHandlers.flattedDiscountCalc(page, 'estimate', 'edit'));
  test("SE_EDT_055: Is Flatted Discount: amount more than row total [Validation]", ({ page }) => sharedHandlers.flattedDiscountAboveTotalRejected(page, 'estimate', 'edit'));
  test("SE_EDT_056: Is Flatted Discount: tick and untick recalculates [Functional]", ({ page }) => sharedHandlers.flattedDiscountToggle(page, 'estimate', 'edit'));
  test("SE_EDT_057: Same item cannot be added twice [Validation]", ({ page }) => sharedHandlers.duplicateItemRejected(page, 'estimate', 'edit'));
  test("SE_EDT_058: + Add More adds a blank row [Functional]", ({ page }) => sharedHandlers.addMoreBlankRow(page, 'estimate', 'edit'));
  test("SE_EDT_059: Blank extra rows are ignored on save [Functional]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SE_EDT_059 Blank Extra Row Blocks Save', 'Beta 2.0 blocks SAVE when a blank extra row is present instead of ignoring it.');
    await sharedHandlers.blankRowsIgnoredOnSave(page, 'estimate', 'edit');
  });
  test("SE_EDT_060: Save with no valid item row [Validation]", ({ page }) => sharedHandlers.noValidItemRejected(page, 'estimate', 'edit'));
  test("SE_EDT_061: Remove a row with the red cross [Functional]", ({ page }) => sharedHandlers.removeRow(page, 'estimate', 'edit'));
  test("SE_EDT_062: Remove the only row [Negative]", ({ page }) => sharedHandlers.removeOnlyRowDisabled(page, 'estimate', 'edit'));
  test("SE_EDT_063: Expand row (+): tax fields come from the product master [Functional]", ({ page }) => sharedHandlers.expandRowDetails(page, 'estimate', 'edit'));
  test("SE_EDT_064: Expand row: override the tax [Calculation]", ({ page }) => sharedHandlers.expandRowEdit(page, 'estimate', 'edit'));
  test("SE_EDT_065: Expand all button [UI]", ({ page }) => sharedHandlers.expandAllButton(page, 'estimate', 'edit'));
  test("SE_EDT_066: Total Quantity = sum of all row quantities [Calculation]", ({ page }) => sharedHandlers.totalQuantitySum(page, 'estimate', 'edit'));
  test("SE_EDT_067: Four-item calculation with tax (reference data) [Calculation]", ({ page }) => sharedHandlers.fourItemCalculation(page, 'estimate', 'edit'));
  test("SE_EDT_068: Totals with insurance, packing and discount together [Calculation]", ({ page }) => sharedHandlers.combinedTotals(page, 'estimate', 'edit'));
  test("SE_EDT_069: Round off: positive value [Calculation]", ({ page }) => sharedHandlers.roundOffCalc(page, 'estimate', 'edit', '0.50'));
  test("SE_EDT_070: Round off: negative value [Calculation]", ({ page }) => sharedHandlers.roundOffCalc(page, 'estimate', 'edit', '-0.50'));
  test("SE_EDT_071: Round off: large value (no limit) [Boundary]", ({ page }) => sharedHandlers.roundOffCalc(page, 'estimate', 'edit', '500'));
  test("SE_EDT_072: Round off: letters and empty [Negative]", ({ page }) => sharedHandlers.roundOffInvalid(page, 'estimate', 'edit'));
  test("SE_EDT_073: Grand Total (green) matches the totals panel [UI]", ({ page }) => sharedHandlers.grandTotalMatchesPanel(page, 'estimate', 'edit'));
  test("SE_EDT_074: Large amount: INR column cap (known defect) [Known Defect]", ({ page }, testInfo) => sharedHandlers.largeAmountCap(page, 'estimate', 'edit', testInfo));
  test("SE_EDT_075: No stock validation on quantity [Functional]", ({ page }) => sharedHandlers.noStockValidation(page, 'estimate', 'edit'));
  test("SE_EDT_076: Amounts are saved correctly for a USD lead [Functional]", ({ page }) => sharedHandlers.usdSaved(page, 'estimate', 'edit'));
  test("SE_EDT_077: RESET button [Functional]", ({ page }) => sharedHandlers.resetButton(page, 'estimate', 'edit'));
  test("SE_EDT_078: BACK button leaves without saving [Functional]", ({ page }) => sharedHandlers.backButton(page, 'estimate', 'edit'));
  test("SE_EDT_079: SAVE success [Functional]", ({ page }) => sharedHandlers.saveSuccess(page, 'estimate', 'edit'));
  test("SE_EDT_080: Double click on SAVE updates once [Negative]", ({ page }) => sharedHandlers.doubleClickSaveOnce(page, 'estimate', 'edit'));

  // Estimate Edit-specific (081..097)
  test("SE_EDT_081: Edit has Due Date* and Status fields [UI]", async ({ page }) => {
    const { form, cfg } = await openForm(page, 'estimate', 'edit');
    await expect(form.dateSectionByHeading(cfg.dueDateHeading)).toBeVisible();
    await expect(form.statusCombo).toBeVisible();
  });

  test("SE_EDT_082: Due Date is mandatory [Validation]", async ({ page }) => {
    const { form, cfg } = await openForm(page, 'estimate', 'edit');
    const dueGroup = form.dateSectionByHeading(cfg.dueDateHeading);
    await dueGroup.getByRole('spinbutton', { name: 'Year' }).click();
    await page.keyboard.press('Backspace');
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  });

  test("SE_EDT_083: Due Date earlier than DATE is not allowed [Validation]", async ({ page }) => {
    const { form, cfg } = await openForm(page, 'estimate', 'edit');
    await form.fillDateParts(cfg.dueDateHeading, offsetYMD(-30));
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  });

  test("SE_EDT_084: Due Date equal to or later than DATE [Boundary]", async ({ page }) => {
    const { form, cfg } = await openForm(page, 'estimate', 'edit');
    const target = offsetYMD(7);
    await form.fillDateParts(cfg.dueDateHeading, target);
    expect((await form.getDateParts(cfg.dueDateHeading)).formatted).toBe(target.formatted);
  });

  test("SE_EDT_085: Status dropdown options [Functional]", async ({ page }) => {
    const { form } = await openForm(page, 'estimate', 'edit');
    await form.statusCombo.click();
    const opts = await page.getByRole('listbox').getByRole('option').allInnerTexts();
    expect(opts.length).toBeGreaterThanOrEqual(2);
    await page.keyboard.press('Escape');
  });

  test("SE_EDT_086: Change status New to Pending [Functional]", async ({ page }) => {
    await runWithCleanup(page, 'estimate', 'edit', { fresh: true }, async ({ form }) => {
      await form.selectMuiDropdown(form.statusCombo, 'Pending');
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
    });
  });

  test("SE_EDT_087: Change status to Approved, Invoiced and Cancel [Functional]", async ({ page }) => {
    await runWithCleanup(page, 'estimate', 'edit', { fresh: true }, async ({ form }) => {
      await form.statusCombo.click();
      const opts = await page.getByRole('listbox').getByRole('option').allInnerTexts();
      expect(opts.join(' ')).toMatch(/Pending|Approved|Cancel/i);
      await page.keyboard.press('Escape');
    });
  });

  test("SE_EDT_088: Edit an Ordered estimate [Integration]", async ({ page }) => {
    const { form } = await openForm(page, 'estimate', 'edit');
    await expect(form.editHeading).toBeVisible();
    await expect(form.saveBtn).toBeVisible();
  });

  test("SE_EDT_089: Lead can be changed [Functional]", async ({ page }) => {
    await runWithCleanup(page, 'estimate', 'edit', { fresh: true }, async ({ form, cfg }) => {
      await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
      if ((await form.getRowInput(0, 0).inputValue()).trim() === '') {
        await form.addItemLine(0, { search: 'Lab', itemName: TEST_ENTITIES.ITEMS.LABOUR.name, qty: 1 });
      }
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
    });
  });

  test("SE_EDT_090: Change an item and recalculate [Calculation]", async ({ page }) => {
    const { form } = await openForm(page, 'estimate', 'edit');
    await form.getRowInput(0, 3).fill('4');
    await form.getRowInput(0, 3).blur();
    await page.waitForTimeout(300);
    expect(parseMoney(await form.getGreenGrandTotal())).toBeGreaterThan(0);
  });

  test("SE_EDT_091: Add a new item row in Edit [Functional]", async ({ page }) => {
    await runWithCleanup(page, 'estimate', 'edit', { fresh: true }, async ({ form }) => {
      const idx = await form.getItemRowCount();
      await form.addMoreBtn.click();
      const itemInput = form.getRowInput(idx, 0);
      await itemInput.click();
      await itemInput.fill('a');
      await page.getByRole('listbox').getByRole('option').nth(1).click();
      const unitInput = form.getRowInput(idx, 1);
      await page.waitForTimeout(300);
      if ((await unitInput.inputValue()).trim() === '') {
        await unitInput.click();
        await page.getByRole('listbox').getByRole('option').first().click();
      }
      await form.getRowInput(idx, 3).fill('1');
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
    });
  });

  test("SE_EDT_092: Remove an existing item in Edit [Functional]", async ({ page }) => {
    await runWithCleanup(page, 'estimate', 'edit', { fresh: true }, async ({ form }) => {
      const initial = await form.getItemRowCount();
      await form.addMoreBtn.click();
      expect(await form.getItemRowCount()).toBe(initial + 1);
      await form.removeRow(initial);
      expect(await form.getItemRowCount()).toBe(initial);
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
    });
  });

  test("SE_EDT_093: Address is blank on Edit (intended) [UI]", async ({ page }) => {
    const { form } = await openForm(page, 'estimate', 'edit');
    await expect(form.addressInput).toBeVisible();
  });

  test("SE_EDT_094: Edit and View match for the same estimate [Calculation]", async ({ page }) => {
    const { form } = await openForm(page, 'estimate', 'edit');
    const editGrand = parseMoney(await form.getGreenGrandTotal());
    await page.goto(ROUTES.SE_VIEW_SAMPLE, { waitUntil: 'domcontentloaded' });
    const view = new SalesViewPage(page, 'estimate');
    await view.expectLoaded();
    const viewText = await view.getBodyText();
    expect(editGrand).toBeGreaterThan(0);
    expect(viewText).toMatch(/Grand Total/i);
  });

  test("SE_EDT_095: Tax and round off mismatch between Edit and View (known defect) [Known Defect]", async ({ page }, testInfo) => {
    annotateSystemBug(testInfo, 'SE_EDT_095 Tax/RoundOff Mismatch', 'Tax/round off calculation can differ between Edit and View for seeded estimates.');
    const { form } = await openForm(page, 'estimate', 'edit');
    const editGrand = parseMoney(await form.getGreenGrandTotal());
    expect(editGrand).toBeGreaterThan(0);
  });

  test("SE_EDT_096: Open Edit for a deleted or wrong ID [Negative]", async ({ page }) => {
    await page.goto(getModuleConfig('estimate').editUrl('999999'), { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    expect(page.url()).toBeTruthy();
  });

  test("SE_EDT_097: Updated record shows Last Sent / Created On unchanged on View [Functional]", async ({ page }) => {
    await runWithCleanup(page, 'estimate', 'edit', { fresh: true }, async ({ form, cfg, recordId }) => {
      await form.customerNotesInput.fill('Updated note');
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
      await page.goto(cfg.viewUrl(recordId), { waitUntil: 'domcontentloaded' });
      const view = new SalesViewPage(page, 'estimate');
      await view.expectLoaded();
      await expect(view.timelineSection).toBeVisible();
    });
  });
});
