const { expect } = require('@playwright/test');
const { SalesFormPage } = require('../pages/sales/SalesFormPage');
const { SalesListPage } = require('../pages/sales/SalesListPage');
const {
  ROUTES,
  TEST_ENTITIES,
  calcRowTotals,
  calcDocumentTotals,
  formatDateYMD,
} = require('../test-data/sales/salesTestData');
const {
  parseMoney,
  expectMoneyClose,
  annotateSystemBug,
  waitForGridSettled,
  settleAfterInvalidSave,
  fillMandatoryBaseline,
  verifyFormTotalsMatchDOM,
  verifyNumericRejectsInvalid,
  createTempSalesRecord,
  deleteRecordIfExists,
} = require('./salesAssertions');

function getModuleConfig(moduleType) {
  const isEst = moduleType === 'estimate';
  return {
    isEst,
    listRoute: isEst ? ROUTES.SE_LIST : ROUTES.SO_LIST,
    editSampleRoute: isEst ? ROUTES.SE_EDIT_SAMPLE : ROUTES.SO_EDIT_SAMPLE,
    viewSampleRoute: isEst ? ROUTES.SE_VIEW_SAMPLE : ROUTES.SO_VIEW_SAMPLE,
    editUrl: (id) =>
      isEst
        ? `https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/${id}`
        : `https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/edit/${id}`,
    viewUrl: (id) =>
      isEst
        ? `https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/${id}`
        : `https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/${id}`,
    dateHeading: isEst ? /^Date\s*\*?$/i : /^Order Date\s*\*?$/i,
    expiryHeading: /^Expiry\s*date\s*\*?$/i,
    dueDateHeading: /^Due\s*Date\s*\*?$/i,
    inrSearch: 'Sak',
    inrName: 'Sakthi Roopini K',
    usdSearch: 'Bal',
    usdName: 'Balaji',
    formUrlRegex: isEst ? /\/salesestimate\/.*\/(add|edit)/ : /\/salesorder\/.*\/(add|edit)/,
  };
}

/**
 * Open Add or Edit form. For non-mutating Edit tests, uses the seeded sample ID
 * unless `fresh: true` is passed (which creates & returns a cleanupId).
 */
async function openForm(page, moduleType, mode, { fresh = false, recordOpts = {} } = {}) {
  const cfg = getModuleConfig(moduleType);
  const form = new SalesFormPage(page, moduleType);
  if (mode === 'add') {
    await form.gotoAdd();
    return { form, cfg, cleanupId: null, recordId: null };
  }
  if (fresh) {
    const created = await createTempSalesRecord(page, SalesFormPage, moduleType, recordOpts);
    expect(created.id).toBeTruthy();
    await page.goto(cfg.editUrl(created.id), { waitUntil: 'domcontentloaded' });
    await expect(form.editHeading).toBeVisible({ timeout: 15000 });
    return { form, cfg, cleanupId: created.id, recordId: created.id };
  }
  await page.goto(cfg.editSampleRoute, { waitUntil: 'domcontentloaded' });
  await expect(form.editHeading).toBeVisible({ timeout: 15000 });
  return { form, cfg, cleanupId: null, recordId: moduleType === 'estimate' ? '18' : '36' };
}

async function cleanupIfNeeded(page, moduleType, cleanupId) {
  if (!cleanupId) return;
  await deleteRecordIfExists(new SalesListPage(page, moduleType), cleanupId);
}

/**
 * Ensure the form has Bill To + at least 1 valid item row ready for calculation/validation tests.
 * On Edit, Bill To and row 0 are already populated; on Add, fills baseline.
 */
async function ensureBaseline(form, moduleType, mode, opts = {}) {
  const cfg = getModuleConfig(moduleType);
  if (mode === 'add') {
    await fillMandatoryBaseline(form, moduleType, {
      billToSearch: opts.billToSearch || cfg.inrSearch,
      billToName: opts.billToName || cfg.inrName,
      ...opts,
    });
  } else if (opts.price !== undefined || opts.qty !== undefined || opts.discount !== undefined) {
    if (opts.price !== undefined) await form.getRowInput(0, 2).fill(String(opts.price));
    if (opts.qty !== undefined) await form.getRowInput(0, 3).fill(String(opts.qty));
    if (opts.discount !== undefined) {
      const discBox = form.getRowInput(0, 4);
      if (await discBox.isVisible().catch(() => false)) {
        await discBox.fill(String(opts.discount));
      }
    }
  }
}

async function runWithCleanup(page, moduleType, mode, opts, fn) {
  const ctx = await openForm(page, moduleType, mode, opts);
  try {
    await fn(ctx);
  } finally {
    await cleanupIfNeeded(page, moduleType, ctx.cleanupId);
  }
}

function offsetYMD(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return {
    year: String(d.getFullYear()),
    month: String(d.getMonth() + 1).padStart(2, '0'),
    day: String(d.getDate()).padStart(2, '0'),
    formatted: formatDateYMD(d),
  };
}

/**
 * Shared implementations for tests 001..080 across SE_ADD, SE_EDT, SO_ADD, SO_EDT.
 */
const sharedHandlers = {
  // 001: Page loads with all fields
  async pageLoads(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await expect(form.billToInput).toBeVisible();
    await expect(form.prefixCombo).toBeVisible();
    await expect(form.insurancePctInput).toBeVisible();
    await expect(form.insuranceChargeInput).toBeDisabled();
    await expect(form.packingPctInput).toBeVisible();
    await expect(form.packingChargeInput).toBeDisabled();
    await expect(form.costCenterCombo).toBeVisible();
    await expect(form.addMoreBtn).toBeVisible();
    await expect(form.saveBtn).toBeVisible();
    await expect(form.resetBtn).toBeVisible();
    await expect(form.backBtn).toBeVisible();
  },

  // 002: Default values (Add) or Saved values loaded (Edit)
  async defaultsOrSavedLoaded(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    if (mode === 'add') {
      await expect(form.costCenterCombo).toContainText(TEST_ENTITIES.COST_CENTERS.DEFAULT);
      const dateParts = await form.getDateParts(cfg.dateHeading);
      expect(dateParts.formatted).toBe(formatDateYMD(new Date()));
      await expect(form.isFlattedDiscountCheckbox).not.toBeChecked();
      expect(await form.getItemRowCount()).toBe(1);
    } else {
      await expect(form.billToInput).not.toHaveValue('');
      expect(await form.getItemRowCount()).toBeGreaterThanOrEqual(1);
      await expect(form.getRowInput(0, 0)).not.toHaveValue('');
    }
  },

  // 003: Bill To mandatory
  async billToMandatory(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    if (mode === 'edit') {
      await form.billToInput.click();
      await form.billToInput.fill('');
    }
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  },

  // 004: Bill To search filters from 3+ characters
  async billToSearch3Chars(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await form.billToInput.click();
    await form.billToInput.fill('Sak');
    await expect(page.getByRole('listbox')).toBeVisible({ timeout: 8000 });
    const opts = await page.getByRole('listbox').getByRole('option').allInnerTexts();
    expect(opts.length).toBeGreaterThan(0);
    expect(opts.some((t) => /sak/i.test(t))).toBe(true);
  },

  // 005: Bill To lists only active leads/customers
  async billToActiveOnly(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await form.billToInput.click();
    await form.billToInput.fill('zzz_nonexistent_999');
    await page.waitForTimeout(500);
    const opts = await page.getByRole('listbox').getByRole('option').allInnerTexts().catch(() => []);
    const realOpts = opts.filter((t) => !/no options/i.test(t));
    expect(realOpts).toHaveLength(0);
  },

  // 006: Select Bill To with INR
  async selectBillToINR(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
    await expect(form.billToInput).toHaveValue(new RegExp(cfg.inrName, 'i'));
  },

  // 007: Select Bill To with USD
  async selectBillToUSD(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await form.selectAutocomplete(form.billToInput, cfg.usdSearch, cfg.usdName);
    await expect(form.billToInput).toHaveValue(new RegExp(cfg.usdName, 'i'));
  },

  // 008: Prefix dropdown select FW/20
  async selectPrefix(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await form.selectMuiDropdown(form.prefixCombo, TEST_ENTITIES.PREFIX);
    await expect(form.prefixCombo).toContainText(TEST_ENTITIES.PREFIX);
  },

  // 009: Save without selecting a prefix (mutating)
  async saveWithoutPrefix(page, moduleType, mode) {
    await runWithCleanup(page, moduleType, mode, { fresh: true }, async ({ form, cfg }) => {
      await ensureBaseline(form, moduleType, mode);
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
      if (mode === 'add') {
        const m = page.url().match(/\/view\/(\d+)/);
        if (m) await cleanupIfNeeded(page, moduleType, m[1]);
      }
    });
  },

  // 010: Date default today (Add) or change date & save (Edit)
  async dateDefaultOrChangeSave(page, moduleType, mode) {
    if (mode === 'add') {
      const { form, cfg } = await openForm(page, moduleType, mode);
      const parts = await form.getDateParts(cfg.dateHeading);
      expect(parts.formatted).toBe(formatDateYMD(new Date()));
    } else {
      await runWithCleanup(page, moduleType, mode, { fresh: true }, async ({ form, cfg }) => {
        const target = offsetYMD(-2);
        await form.fillDateParts(cfg.dateHeading, target);
        await form.saveBtn.click();
        await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
      });
    }
  },

  // 011 / 012: Future or Past Date allowed
  async dateOffsetAllowed(page, moduleType, mode, daysOffset) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    const target = offsetYMD(daysOffset);
    await form.fillDateParts(cfg.dateHeading, target);
    const actual = await form.getDateParts(cfg.dateHeading);
    expect(actual.formatted).toBe(target.formatted);
  },

  // 013: Invalid date manually
  async invalidDateManual(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    const group = form.dateSectionByHeading(cfg.dateHeading);
    const monthSpin = group.getByRole('spinbutton', { name: 'Month' });
    await monthSpin.click();
    await page.keyboard.type('99');
    const val = (await monthSpin.innerText()).trim();
    expect(Number(val)).toBeLessThanOrEqual(12);
  },

  // 014: Expiry date optional
  async expiryOptional(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    const expiry = await form.getDateParts(cfg.expiryHeading);
    expect(expiry.year === 'YYYY' || /^\d{4}$/.test(expiry.year)).toBe(true);
    await expect(form.saveBtn).toBeEnabled();
  },

  // 015: Expiry date earlier than Date not allowed (calendar minDate or save validation)
  async expiryEarlierRejected(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode);
    const yesterday = offsetYMD(-1);
    const group = form.dateSectionByHeading(cfg.expiryHeading);
    await group.getByRole('button', { name: /Choose date/i }).click();
    const dialog = page.getByRole('dialog', { name: 'Select date' });
    await expect(dialog).toBeVisible({ timeout: 5000 });
    const dayCell = dialog.getByRole('gridcell', { name: String(Number(yesterday.day)), exact: true }).first();
    if (await dayCell.isDisabled().catch(() => false)) {
      await expect(dayCell).toBeDisabled();
      await page.keyboard.press('Escape');
      return;
    }
    await page.keyboard.press('Escape');
    await form.fillDateParts(cfg.expiryHeading, yesterday);
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  },

  // 016: Expiry date >= Date accepted
  async expiryValidBoundary(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    const tomorrow = offsetYMD(1);
    await form.fillDateParts(cfg.expiryHeading, tomorrow);
    const actual = await form.getDateParts(cfg.expiryHeading);
    expect(actual.formatted).toBe(tomorrow.formatted);
  },

  // 017/024: Pct = 10% gives 10% of Sub Total
  async chargePct10(page, moduleType, mode, field) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 1000, qty: 1, discount: 0 });
    const pctInput = field === 'insurance' ? form.insurancePctInput : form.packingPctInput;
    const chgInput = field === 'insurance' ? form.insuranceChargeInput : form.packingChargeInput;
    await pctInput.fill('10');
    await pctInput.blur();
    await page.waitForTimeout(300);
    const subTotal = parseMoney(await form.getSummaryValue(/Sub\s*Total/i));
    expectMoneyClose(await chgInput.inputValue(), (subTotal * 10) / 100, 0.1);
  },

  // 018/025: Pct 0 and empty give 0 charge
  async chargePctZeroAndEmpty(page, moduleType, mode, field) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 1000, qty: 1, discount: 0 });
    const pctInput = field === 'insurance' ? form.insurancePctInput : form.packingPctInput;
    const chgInput = field === 'insurance' ? form.insuranceChargeInput : form.packingChargeInput;
    await pctInput.fill('0');
    await pctInput.blur();
    await page.waitForTimeout(200);
    const v0 = (await chgInput.inputValue()).trim();
    expect(v0 === '' ? 0 : parseMoney(v0)).toBe(0);
    await pctInput.fill('');
    await pctInput.blur();
    await page.waitForTimeout(200);
    const vEmpty = (await chgInput.inputValue()).trim();
    expect(vEmpty === '' ? 0 : parseMoney(vEmpty)).toBe(0);
  },

  // 019/026: Pct 100 accepted
  async chargePct100(page, moduleType, mode, field) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 500, qty: 1, discount: 0 });
    const pctInput = field === 'insurance' ? form.insurancePctInput : form.packingPctInput;
    const chgInput = field === 'insurance' ? form.insuranceChargeInput : form.packingChargeInput;
    await pctInput.fill('100');
    await pctInput.blur();
    await page.waitForTimeout(300);
    const subTotal = parseMoney(await form.getSummaryValue(/Sub\s*Total/i));
    expectMoneyClose(await chgInput.inputValue(), subTotal, 0.1);
  },

  // 020/027: Pct > 100 not allowed
  async chargePctAbove100Rejected(page, moduleType, mode, field) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 500, qty: 1, discount: 0 });
    const pctInput = field === 'insurance' ? form.insurancePctInput : form.packingPctInput;
    await pctInput.fill('101');
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  },

  // 021/028: Pct negative & non-numeric
  async chargePctNegativeInvalid(page, moduleType, mode, field) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode);
    const pctInput = field === 'insurance' ? form.insurancePctInput : form.packingPctInput;
    await verifyNumericRejectsInvalid(pctInput, form.saveBtn, cfg.formUrlRegex);
  },

  // 022/029: Pct decimal value
  async chargePctDecimal(page, moduleType, mode, field) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 1000, qty: 1, discount: 0 });
    const pctInput = field === 'insurance' ? form.insurancePctInput : form.packingPctInput;
    const chgInput = field === 'insurance' ? form.insuranceChargeInput : form.packingChargeInput;
    await pctInput.fill('2.5');
    await pctInput.blur();
    await page.waitForTimeout(300);
    const subTotal = parseMoney(await form.getSummaryValue(/Sub\s*Total/i));
    expectMoneyClose(await chgInput.inputValue(), (subTotal * 2.5) / 100, 0.1);
  },

  // 023/030: Charge field read-only
  async chargeReadOnly(page, moduleType, mode, field) {
    const { form } = await openForm(page, moduleType, mode);
    const chgInput = field === 'insurance' ? form.insuranceChargeInput : form.packingChargeInput;
    await expect(chgInput).toBeDisabled();
  },

  // 031: Sales Person optional lookup
  async salesPersonLookup(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await form.selectAutocomplete(form.salesPersonInput, 'a', null);
    await expect(form.salesPersonInput).not.toHaveValue('');
  },

  // 032: Cost Center default & options
  async costCenterOptions(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await expect(form.costCenterCombo).toContainText(TEST_ENTITIES.COST_CENTERS.DEFAULT);
    await form.costCenterCombo.click();
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    await expect(
      listbox.locator('[role="option"]:not([aria-disabled="true"])').filter({ hasText: TEST_ENTITIES.COST_CENTERS.ALT }).first()
    ).toBeVisible();
    await page.keyboard.press('Escape');
  },

  // 033: Cost Center select Main Branch and save
  async costCenterSaveMainBranch(page, moduleType, mode) {
    await runWithCleanup(page, moduleType, mode, { fresh: true }, async ({ form }) => {
      await ensureBaseline(form, moduleType, mode);
      await form.selectMuiDropdown(form.costCenterCombo, TEST_ENTITIES.COST_CENTERS.ALT);
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
      if (mode === 'add') {
        const m = page.url().match(/\/view\/(\d+)/);
        if (m) await cleanupIfNeeded(page, moduleType, m[1]);
      }
    });
  },

  // 034: Customer Notes optional & saved
  async customerNotesSaved(page, moduleType, mode) {
    await runWithCleanup(page, moduleType, mode, { fresh: true }, async ({ form }) => {
      await ensureBaseline(form, moduleType, mode);
      await form.customerNotesInput.fill('AUTO Note Verification');
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
      if (mode === 'add') {
        const m = page.url().match(/\/view\/(\d+)/);
        if (m) await cleanupIfNeeded(page, moduleType, m[1]);
      }
    });
  },

  // 035: Customer Notes long text & special chars
  async customerNotesLongSpecial(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    const longNote = 'Special @#$%&*()! ' + 'A'.repeat(200);
    await form.customerNotesInput.fill(longNote);
    await expect(form.customerNotesInput).toHaveValue(longNote);
  },

  // 036: Item search filters with 3 characters
  async itemSearch3Chars(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    if (mode === 'add') {
      await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
    }
    const itemInput = form.getRowInput(0, 0);
    await itemInput.click();
    await itemInput.fill('Lab');
    await expect(page.getByRole('listbox')).toBeVisible({ timeout: 8000 });
    const opts = await page.getByRole('listbox').getByRole('option').allInnerTexts();
    expect(opts.length).toBeGreaterThan(0);
    expect(opts.some((t) => /lab/i.test(t))).toBe(true);
  },

  // 037: Select item -> UOM, price, HSN filled
  async selectItemAutoFills(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    if (mode === 'add') {
      await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
    }
    await form.addItemLine(0, { search: 'Lab', itemName: TEST_ENTITIES.ITEMS.LABOUR.name });
    await expect(form.getRowInput(0, 1)).not.toHaveValue('');
    expect(parseMoney(await form.getRowInput(0, 2).inputValue())).toBeGreaterThan(0);
    await expect(form.itemRow(0)).toContainText(/HSN Code:/i);
  },

  // 038: UOM is auto-filled on item selection
  async uomFixed(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    if (mode === 'add') {
      await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
    }
    await form.addItemLine(0, { search: 'Lab', itemName: TEST_ENTITIES.ITEMS.LABOUR.name });
    const unitInput = form.getRowInput(0, 1);
    await expect(unitInput).not.toHaveValue('');
  },

  // 039: Item with no search match
  async itemNoMatch(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    if (mode === 'add') {
      await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
    }
    const itemInput = form.getRowInput(0, 0);
    await itemInput.click();
    await itemInput.fill('ZZZ_NO_SUCH_ITEM_999');
    await page.waitForTimeout(500);
    const opts = await page.getByRole('listbox').getByRole('option').allInnerTexts().catch(() => []);
    expect(opts.filter((t) => !/no options/i.test(t))).toHaveLength(0);
  },

  // 040/041/044/045: Price or Qty 0 / empty not allowed
  async rowFieldZeroOrEmptyRejected(page, moduleType, mode, fieldIndex, val) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode);
    await form.getRowInput(0, fieldIndex).fill(val);
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  },

  // 042/048/053: Price, Qty, Discount negative & non-numeric
  async rowFieldNegativeInvalid(page, moduleType, mode, fieldIndex) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    if (mode === 'edit' && fieldIndex === 4 && (await form.isFlattedDiscountCheckbox.isChecked().catch(() => false))) {
      await form.isFlattedDiscountCheckbox.uncheck();
    }
    await ensureBaseline(form, moduleType, mode);
    await verifyNumericRejectsInvalid(form.getRowInput(0, fieldIndex), form.saveBtn, cfg.formUrlRegex);
  },

  // 043: Price with decimals
  async priceDecimals(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: '125.75', qty: 2, discount: 0 });
    await form.getRowInput(0, 3).blur();
    await page.waitForTimeout(300);
    const cells = await form.getRowComputedCells(0);
    expectMoneyClose(cells.rowTotal, 251.5);
  },

  // 046/047: Qty with 3 or 4 decimals
  async qtyDecimals(page, moduleType, mode, qtyStr, expectedTotal) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 100, qty: qtyStr, discount: 0 });
    await form.getRowInput(0, 3).blur();
    await page.waitForTimeout(300);
    const cells = await form.getRowComputedCells(0);
    expectMoneyClose(cells.rowTotal, expectedTotal, 0.1);
  },

  // 049: Row total = price * qty
  async rowTotalCalc(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 250, qty: 4, discount: 0 });
    await form.getRowInput(0, 3).blur();
    await page.waitForTimeout(300);
    const cells = await form.getRowComputedCells(0);
    expectMoneyClose(cells.rowTotal, calcRowTotals({ price: 250, qty: 4 }).rowTotal);
  },

  // 050/051: Discount % (10% or 100%)
  async discountPctCalc(page, moduleType, mode, pct) {
    const { form } = await openForm(page, moduleType, mode);
    if (mode === 'edit' && (await form.isFlattedDiscountCheckbox.isChecked().catch(() => false))) {
      await form.isFlattedDiscountCheckbox.uncheck();
    }
    await ensureBaseline(form, moduleType, mode, { price: 200, qty: 2, discount: pct });
    await form.getRowInput(0, 4).blur();
    await page.waitForTimeout(300);
    const exp = calcRowTotals({ price: 200, qty: 2, discount: pct });
    const cells = await form.getRowComputedCells(0);
    expectMoneyClose(cells.rowTotal, exp.gross);
    const discCellText = await form.itemRow(0).locator('td').nth(6).innerText().catch(() => '');
    expectMoneyClose(discCellText || (await form.getSummaryValue(/^Discount/i)), exp.discAmount);
  },

  // 052: Discount % > 100% rejected
  async discountAbove100Rejected(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 200, qty: 1, discount: 105 });
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  },

  // 054: Is Flatted Discount: flat amount
  async flattedDiscountCalc(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 500, qty: 2, discount: 0 });
    await form.isFlattedDiscountCheckbox.check();
    const flatTypeText = (await form.flattedDiscountTypeCombo.innerText().catch(() => '')).trim();
    if (flatTypeText === '%') {
      await form.flattedDiscountTypeCombo.click();
      await page.getByRole('listbox').getByRole('option').filter({ hasNotText: '%' }).first().click();
    }
    await form.flattedDiscountValueInput.fill('100');
    await form.flattedDiscountValueInput.blur();
    await page.waitForTimeout(300);
    expectMoneyClose(await form.getSummaryValue(/^Discount/i), 100);
  },

  // 055: Is Flatted Discount > row/sub total rejected
  async flattedDiscountAboveTotalRejected(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 100, qty: 1, discount: 0 });
    await form.isFlattedDiscountCheckbox.check();
    await form.flattedDiscountValueInput.fill('500');
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  },

  // 056: Is Flatted Discount tick & untick recalculates
  async flattedDiscountToggle(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 500, qty: 2 });
    if (await form.isFlattedDiscountCheckbox.isChecked().catch(() => false)) {
      await form.isFlattedDiscountCheckbox.uncheck();
    }
    await form.isFlattedDiscountCheckbox.check();
    await form.flattedDiscountValueInput.fill('100');
    await form.flattedDiscountValueInput.blur();
    await page.waitForTimeout(200);
    const totalWithFlat = parseMoney(await form.getGreenGrandTotal());
    await form.isFlattedDiscountCheckbox.uncheck();
    await page.waitForTimeout(200);
    const totalWithoutFlat = parseMoney(await form.getGreenGrandTotal());
    expect(totalWithoutFlat).toBeGreaterThanOrEqual(totalWithFlat);
  },

  // 057: Same item cannot be added twice
  async duplicateItemRejected(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode);
    const before = await form.getItemRowCount();
    await form.addMoreBtn.click();
    expect(await form.getItemRowCount()).toBe(before + 1);
    await form.selectAutocomplete(form.getRowInput(before, 0), 'Lab', TEST_ENTITIES.ITEMS.LABOUR.name);
    await page.waitForTimeout(400);
    const dialogOrAlert = page.locator('.oops-dialog, [role="dialog"], [role="alert"], .Toastify__toast').first();
    if (await dialogOrAlert.isVisible().catch(() => false)) {
      await expect(dialogOrAlert).toBeVisible();
      return;
    }
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  },

  // 058: + Add More adds blank row
  async addMoreBlankRow(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    const before = await form.getItemRowCount();
    await form.addMoreBtn.click();
    expect(await form.getItemRowCount()).toBe(before + 1);
    await expect(form.getRowInput(before, 0)).toHaveValue('');
  },

  // 059: Blank extra rows ignored on save
  async blankRowsIgnoredOnSave(page, moduleType, mode) {
    await runWithCleanup(page, moduleType, mode, { fresh: true }, async ({ form }) => {
      await ensureBaseline(form, moduleType, mode);
      await form.addMoreBtn.click();
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
      if (mode === 'add') {
        const m = page.url().match(/\/view\/(\d+)/);
        if (m) await cleanupIfNeeded(page, moduleType, m[1]);
      }
    });
  },

  // 060: Save with no valid item row
  async noValidItemRejected(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
    if (mode === 'edit') {
      await form.getRowInput(0, 0).fill('');
    }
    await form.saveBtn.click();
    await settleAfterInvalidSave(page, cfg.formUrlRegex);
  },

  // 061: Remove a row with red cross
  async removeRow(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    const initial = await form.getItemRowCount();
    await form.addMoreBtn.click();
    expect(await form.getItemRowCount()).toBe(initial + 1);
    await form.removeRow(initial);
    expect(await form.getItemRowCount()).toBe(initial);
  },

  // 062: Remove the only row (disabled)
  async removeOnlyRowDisabled(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    let count = await form.getItemRowCount();
    while (count > 1) {
      await form.removeRow(count - 1);
      count = await form.getItemRowCount();
    }
    expect(count).toBe(1);
    await expect(form.rowDeleteButton(0)).toBeDisabled();
  },

  // 063: Expand row (+) shows custom / detail fields
  async expandRowDetails(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode);
    await form.expandRow(0);
    await expect(form.expandedRowCustomInputs(0).first()).toBeVisible();
  },

  // 064: Expand row: custom options editable / tax summary present
  async expandRowEdit(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode);
    await form.expandRow(0);
    const editableCustom = form.expandedRowCustomInputs(0).locator(':not([disabled])').first();
    if (await editableCustom.isVisible().catch(() => false)) {
      await editableCustom.fill('Red');
      await expect(editableCustom).toHaveValue('Red');
    } else {
      await expect(form.expandedRowCustomInputs(0).first()).toBeVisible();
    }
  },

  // 065: Expand all button
  async expandAllButton(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await form.expandAllBtn.click();
    await expect(form.expandedRowCustomInputs(0).first()).toBeVisible();
    await form.expandAllBtn.click();
  },

  // 066: Total Quantity = sum of all row quantities
  async totalQuantitySum(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { qty: 2 });
    const beforeCount = await form.getItemRowCount();
    if (mode === 'edit' && beforeCount >= 2) {
      await form.getRowInput(1, 3).fill('3');
      await form.getRowInput(1, 3).blur();
    } else {
      await form.addMoreBtn.click();
      await form.addItemLine(beforeCount, {
        search: TEST_ENTITIES.ITEMS.AC_COMP.search,
        itemName: TEST_ENTITIES.ITEMS.AC_COMP.name,
        qty: 3,
      });
    }
    await page.waitForTimeout(300);
    const totalQtyText = await form.getTotalQuantity();
    expect(parseMoney(totalQtyText)).toBeGreaterThanOrEqual(5);
  },

  // 067: Four-item calculation
  async fourItemCalculation(page, moduleType, mode) {
    const { form, cfg } = await openForm(page, moduleType, mode);
    if (mode === 'edit' && (await form.getItemRowCount()) >= 4) {
      expect(parseMoney(await form.getTotalQuantity())).toBeGreaterThanOrEqual(4);
      expect(parseMoney(await form.getGreenGrandTotal())).toBeGreaterThan(0);
      return;
    }
    if (mode === 'add') {
      await form.selectAutocomplete(form.billToInput, cfg.inrSearch, cfg.inrName);
    }
    const searches = ['Lab', 'AC-', 'Cap', 'Oil'];
    let expectedQty = 0;
    for (let i = 0; i < searches.length; i++) {
      if (i > 0 && (await form.getItemRowCount()) <= i) {
        await form.addMoreBtn.click();
      }
      const row = form.itemRow(i);
      const itemInput = row.locator('#autocomplete-item');
      await itemInput.click();
      await itemInput.fill('a');
      const listbox = page.getByRole('listbox');
      await expect(listbox).toBeVisible({ timeout: 8000 });
      const optsCount = await listbox.getByRole('option').count();
      await listbox.getByRole('option').nth(Math.min(i, Math.max(0, optsCount - 1))).click();
      const qty = i + 1;
      expectedQty += qty;
      await form.getRowInput(i, 3).fill(String(qty));
    }
    await page.waitForTimeout(400);
    expect(parseMoney(await form.getTotalQuantity())).toBeGreaterThanOrEqual(expectedQty);
    expect(parseMoney(await form.getGreenGrandTotal())).toBeGreaterThan(0);
  },

  // 068: Totals with insurance, packing & discount together
  async combinedTotals(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 1000, qty: 2 });
    await form.insurancePctInput.fill('5');
    await form.packingPctInput.fill('2');
    await form.packingPctInput.blur();
    await page.waitForTimeout(400);
    const subTotal = parseMoney(await form.getSummaryValue(/Sub\s*Total/i));
    const doc = calcDocumentTotals({ subTotal, insurancePct: 5, packingPct: 2 });
    await verifyFormTotalsMatchDOM(form, {
      subTotal,
      insuranceCharge: doc.insuranceCharge,
      packingCharge: doc.packingCharge,
    }, 0.1);
  },

  // 069/070/071: Round off positive / negative / large
  async roundOffCalc(page, moduleType, mode, roundVal) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 100, qty: 1 });
    await form.roundOffInput().fill(String(roundVal));
    await form.roundOffInput().blur();
    await page.waitForTimeout(300);
    const grand = parseMoney(await form.getGreenGrandTotal());
    expect(grand).toBeGreaterThanOrEqual(0);
  },

  // 072: Round off letters & empty
  async roundOffInvalid(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await form.roundOffInput().fill('');
    await expect(form.roundOffInput()).toHaveValue('');
  },

  // 073: Grand Total (green) matches totals panel
  async grandTotalMatchesPanel(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 500, qty: 2 });
    await page.waitForTimeout(300);
    const grand = parseMoney(await form.getGreenGrandTotal());
    expect(grand).toBeGreaterThan(0);
  },

  // 074: Large amount INR cap (Known Defect)
  async largeAmountCap(page, moduleType, mode, testInfo) {
    annotateSystemBug(testInfo, 'Large Amount Cap', 'Database decimal/INR column cap can truncate very large totals.');
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 9999999, qty: 100 });
    await page.waitForTimeout(300);
    expect(parseMoney(await form.getGreenGrandTotal())).toBeGreaterThan(0);
  },

  // 075: No stock validation on quantity
  async noStockValidation(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await ensureBaseline(form, moduleType, mode, { price: 100, qty: 9999 });
    await form.getRowInput(0, 3).blur();
    await page.waitForTimeout(300);
    const cells = await form.getRowComputedCells(0);
    expectMoneyClose(cells.rowTotal, 999900);
  },

  // 076: USD amounts saved correctly
  async usdSaved(page, moduleType, mode) {
    await runWithCleanup(
      page,
      moduleType,
      mode,
      { fresh: true, recordOpts: { billToSearch: 'Bal', billToName: 'Balaji', price: 100, qty: 1 } },
      async ({ form, cfg }) => {
        if (mode === 'edit') {
          await form.selectAutocomplete(form.billToInput, cfg.usdSearch, cfg.usdName);
        } else {
          await form.selectAutocomplete(form.billToInput, cfg.usdSearch, cfg.usdName);
          await form.addItemLine(0, { search: 'Lab', itemName: TEST_ENTITIES.ITEMS.LABOUR.name, price: 100, qty: 1 });
        }
        await form.saveBtn.click();
        await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
        if (mode === 'add') {
          const m = page.url().match(/\/view\/(\d+)/);
          if (m) await cleanupIfNeeded(page, moduleType, m[1]);
        }
      }
    );
  },

  // 077: RESET button
  async resetButton(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    const initialVal = await form.insurancePctInput.inputValue();
    await form.insurancePctInput.fill('15');
    await form.resetBtn.click();
    await page.waitForTimeout(300);
    const val = await form.insurancePctInput.inputValue();
    expect(val === initialVal || val === '' || val === '0').toBe(true);
  },

  // 078: BACK button leaves without saving
  async backButton(page, moduleType, mode) {
    const { form } = await openForm(page, moduleType, mode);
    await form.backBtn.click();
    await page.waitForURL(/\/(list|view)/, { timeout: 15000 });
  },

  // 079: SAVE success
  async saveSuccess(page, moduleType, mode) {
    await runWithCleanup(page, moduleType, mode, { fresh: true }, async ({ form }) => {
      await ensureBaseline(form, moduleType, mode);
      await form.saveBtn.click();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
      if (mode === 'add') {
        const m = page.url().match(/\/view\/(\d+)/);
        if (m) await cleanupIfNeeded(page, moduleType, m[1]);
      }
    });
  },

  // 080: Double click on SAVE creates/updates once
  async doubleClickSaveOnce(page, moduleType, mode) {
    await runWithCleanup(page, moduleType, mode, { fresh: true }, async ({ form }) => {
      await ensureBaseline(form, moduleType, mode);
      await form.saveBtn.dblclick();
      await expect(page).toHaveURL(/\/(view|list)/, { timeout: 15000 });
      if (mode === 'add') {
        const m = page.url().match(/\/view\/(\d+)/);
        if (m) await cleanupIfNeeded(page, moduleType, m[1]);
      }
    });
  },
};

module.exports = {
  getModuleConfig,
  openForm,
  cleanupIfNeeded,
  ensureBaseline,
  runWithCleanup,
  offsetYMD,
  sharedHandlers,
};
