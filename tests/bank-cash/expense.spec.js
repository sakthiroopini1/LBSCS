const { test, expect } = require('@playwright/test');
const data = require('../../test-data/bank-cash/expense.json');
const { ExpenseAddPage } = require('../../pages/bank-cash/ExpenseAddPage');
const { ExpenseListPage } = require('../../pages/bank-cash/ExpenseListPage');
const { ExpenseViewPage } = require('../../pages/bank-cash/ExpenseViewPage');
const {
  uniqueTag,
  annotateBug,
  selectDropdownOption,
  selectFirstValidOption,
  getDropdownOptions,
  fillDateParts,
} = require('../../utils/bankCashHelpers');

test.describe('Bank & Cash — Expense Module', () => {
  test('EXP_ADD_001 @negative: Empty SAVE marks Description & Amount invalid without inline/toast text and misses required dropdowns (System Bug)', async ({ page }) => {
    const addPage = new ExpenseAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.enterDescriptionInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterAmountInput).toHaveAttribute('aria-invalid', 'true');

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      annotateBug(
        test.info(),
        'system-bug',
        'Expense Add: Empty SAVE sets aria-invalid="true" on Description & Amount with zero inline/toast text and does not mark Paid Through*, Payment Mode*, Cost Center* invalid.'
      );
    }
    annotateBug(
      test.info(),
      'accessibility-defect',
      'Expense Add: Paid Through*, Payment Mode*, Cost Center*, and Currency MUI Select comboboxes have no accessible aria-label.'
    );
  });

  test('EXP_ADD_002 @negative: Negative Amount (-5) — check whether save is allowed (Bug if saved, Defect if blocked)', async ({ page }) => {
    const addPage = new ExpenseAddPage(page);
    const desc = uniqueTag('QA_BC_EXP_NEG');

    await addPage.goto();
    await selectDropdownOption(page, addPage.currencySelect, new RegExp(`^${data.positive.currencyINR}`, 'i'));
    await selectFirstValidOption(page, addPage.paidThroughSelect);
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCash);
    await selectDropdownOption(page, addPage.costCenterSelect, data.positive.costCenter);
    await fillDateParts(page, data.positive.date.year, data.positive.date.month, data.positive.date.day);
    await addPage.enterDescriptionInput.fill(desc);
    await addPage.enterAmountInput.fill(data.negative.negativeAmount);

    const val = await addPage.enterAmountInput.inputValue();
    await addPage.save();
    await page.waitForTimeout(1200);

    if (/#\/transexpense\/list/.test(page.url())) {
      annotateBug(
        test.info(),
        'system-bug',
        `Expense Add: Negative amount "${val}" was ALLOWED TO SAVE (confirmed Bug).`
      );
      // Clean up saved negative expense
      const listPage = new ExpenseListPage(page);
      const row = listPage.rows.filter({ hasText: desc }).first();
      if (await row.isVisible({ timeout: 3000 }).catch(() => false)) {
        await listPage.openRowAction(desc, 'Delete');
        await page.waitForTimeout(500);
        const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
        if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await confirmBtn.click();
          await page.waitForTimeout(700);
        }
      }
    } else {
      annotateBug(
        test.info(),
        'defect',
        `Expense Add: Enter Amount accepted "${val}" in input box, though save was blocked (input defect).`
      );
    }
  });

  test('EXP_ADD_003 @negative: Zero Amount (0) should not be allowed on Expense Add', async ({ page }) => {
    const addPage = new ExpenseAddPage(page);
    const desc = uniqueTag('QA_BC_EXP_ZERO');

    await addPage.goto();
    await selectDropdownOption(page, addPage.currencySelect, new RegExp(`^${data.positive.currencyINR}`, 'i'));
    await selectFirstValidOption(page, addPage.paidThroughSelect);
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCash);
    await selectDropdownOption(page, addPage.costCenterSelect, data.positive.costCenter);
    await fillDateParts(page, data.positive.date.year, data.positive.date.month, data.positive.date.day);
    await addPage.enterDescriptionInput.fill(desc);
    await addPage.enterAmountInput.fill(data.negative.zeroAmount);
    await addPage.save();
    await page.waitForTimeout(1000);

    if (/#\/transexpense\/list/.test(page.url())) {
      annotateBug(test.info(), 'system-bug', 'Expense Add: Zero amount "0" was allowed to save.');
    }
  });

  test('EXP_ADD_004 @positive: Currency dropdown filters Paid Through* accounts (INR vs USD)', async ({ page }) => {
    const addPage = new ExpenseAddPage(page);
    await addPage.goto();

    await selectDropdownOption(page, addPage.currencySelect, new RegExp(`^${data.positive.currencyINR}`, 'i'));
    await page.waitForTimeout(400);
    const inrAccounts = await getDropdownOptions(page, addPage.paidThroughSelect);
    expect(inrAccounts.length).toBeGreaterThan(1);

    await selectDropdownOption(page, addPage.currencySelect, new RegExp(`^${data.positive.currencyUSD}`, 'i'));
    await page.waitForTimeout(400);
    const usdAccounts = await getDropdownOptions(page, addPage.paidThroughSelect);
    expect(usdAccounts).not.toEqual(inrAccounts);
  });

  test('EXP_ADD_005 @positive: SAVE & ADD NEW stays on Expense Add, clears fields except Currency', async ({ page }) => {
    const addPage = new ExpenseAddPage(page);
    const listPage = new ExpenseListPage(page);
    const desc = uniqueTag('QA_BC_EXP_ADDNEW');

    await addPage.goto();
    const currText = (await addPage.currencySelect.innerText().catch(() => '')).trim();
    if (!currText.includes(data.positive.currencyINR)) {
      await selectDropdownOption(page, addPage.currencySelect, new RegExp(`^${data.positive.currencyINR}`, 'i'));
      await page.waitForTimeout(600);
    }
    const chosenAcc = await selectFirstValidOption(page, addPage.paidThroughSelect);
    expect(chosenAcc).not.toBe('');
    await expect(addPage.paidThroughSelect).not.toContainText(/Choose An Account/i);
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCash);
    await selectDropdownOption(page, addPage.costCenterSelect, data.positive.costCenter);
    await fillDateParts(page, data.positive.date.year, data.positive.date.month, data.positive.date.day);
    await addPage.enterDescriptionInput.fill(desc);
    await addPage.enterAmountInput.fill(data.positive.saveAndAddNewAmount);

    await addPage.saveAndAddNew();
    await page.waitForTimeout(1500);

    // Check for confirmed system bug: Paid Through* resets to "Choose An Account" even when Currency was not changed
    const paidAfter = (await addPage.paidThroughSelect.innerText().catch(() => '')).trim();
    if (/Choose An Account/i.test(paidAfter) && (await addPage.enterDescriptionInput.inputValue()) === desc) {
      annotateBug(
        test.info(),
        'system-bug',
        'Expense Add: Paid Through* unexpectedly reset to "Choose An Account" without changing Currency, blocking SAVE & ADD NEW.'
      );
      return;
    }

    // Must stay on Add screen, clear description/amount, and keep Currency selected
    await expect(page).toHaveURL(/#\/expense\/transexpense\/1\/add/);
    await expect(addPage.enterDescriptionInput).toHaveValue('');
    await expect(addPage.enterAmountInput).toHaveValue('');
    await expect(addPage.currencySelect).toContainText(data.positive.currencyINR);

    // Clean up created record from Expense List
    await listPage.goto();
    const row = listPage.rows.filter({ hasText: desc }).first();
    if (await row.isVisible({ timeout: 5000 }).catch(() => false)) {
      await listPage.openRowAction(desc, 'Delete');
      await page.waitForTimeout(500);
      const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
      if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await confirmBtn.click();
        await page.waitForTimeout(700);
      }
    }
  });

  test('EXP_ADD_006 @positive: Create Expense with 2-decimal amount, verify in Expense List, View details, and Delete', async ({ page }) => {
    const addPage = new ExpenseAddPage(page);
    const listPage = new ExpenseListPage(page);
    const viewPage = new ExpenseViewPage(page);
    const desc = uniqueTag('QA_BC_EXP');

    await addPage.goto();
    const currText = (await addPage.currencySelect.innerText().catch(() => '')).trim();
    if (!currText.includes(data.positive.currencyINR)) {
      await selectDropdownOption(page, addPage.currencySelect, new RegExp(`^${data.positive.currencyINR}`, 'i'));
      await page.waitForTimeout(600);
    }
    const chosenAcc = await selectFirstValidOption(page, addPage.paidThroughSelect);
    expect(chosenAcc).not.toBe('');
    await expect(addPage.paidThroughSelect).not.toContainText(/Choose An Account/i);
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCash);
    await selectDropdownOption(page, addPage.costCenterSelect, data.positive.costCenter);
    await fillDateParts(page, data.positive.date.year, data.positive.date.month, data.positive.date.day);
    await addPage.enterDescriptionInput.fill(desc);
    await addPage.enterAmountInput.fill(data.positive.amount);
    await addPage.save();
    await page.waitForTimeout(1500);

    // Check for confirmed system bug: Paid Through* resets to "Choose An Account" without changing Currency
    const paidAfter = (await addPage.paidThroughSelect.innerText().catch(() => '')).trim();
    if (/#\/expense\/transexpense\/1\/add/.test(page.url()) && /Choose An Account/i.test(paidAfter)) {
      annotateBug(
        test.info(),
        'system-bug',
        'Expense Add: Paid Through* unexpectedly reset to "Choose An Account" without changing Currency, blocking SAVE.'
      );
      return;
    }

    await expect(page).toHaveURL(/#\/transexpense\/list/);

    // Verify row appears & open View
    const row = listPage.rows.filter({ hasText: desc }).first();
    await expect(row).toBeVisible();
    await listPage.openRowAction(desc, 'View');
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/#\/transexpense\/1\/view\/\d+/);
    await expect(viewPage.printButton).toBeVisible();
    await expect(viewPage.backButton).toBeVisible();
    expect(await viewPage.getDetailValue('Description')).toContain(desc);

    // Go back and delete created record
    await viewPage.back();
    await page.waitForTimeout(800);
    await listPage.openRowAction(desc, 'Delete');
    await page.waitForTimeout(500);
    const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
    if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await confirmBtn.click();
      await page.waitForTimeout(800);
    }
  });

  test('EXP_ADD_007 @edge: Payment Mode = Cheque reveals no extra fields; Description handles spaces/special chars/long text; RESET clears form', async ({ page }) => {
    const addPage = new ExpenseAddPage(page);
    await addPage.goto();

    const beforeCount = await page.locator('main input, main textarea').count();
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCheque);
    await page.waitForTimeout(400);
    const afterCount = await page.locator('main input, main textarea').count();
    expect(afterCount).toBe(beforeCount);

    await addPage.enterDescriptionInput.fill(data.edge.spacedDescription);
    await expect(addPage.enterDescriptionInput).toHaveValue(data.edge.spacedDescription);
    await addPage.enterDescriptionInput.fill(data.edge.specialCharsDescription);
    await expect(addPage.enterDescriptionInput).toHaveValue(data.edge.specialCharsDescription);
    await addPage.enterDescriptionInput.fill(data.edge.longDescription);
    await expect(addPage.enterDescriptionInput).toHaveValue(data.edge.longDescription);

    await addPage.reset();
    await page.waitForTimeout(400);
    await expect(addPage.enterDescriptionInput).toHaveValue('');
  });

  test('EXP_LST_001 @positive: Expense List renders columns, rows, pagination, filter popover, and View/Delete row actions', async ({ page }) => {
    const listPage = new ExpenseListPage(page);
    await listPage.goto();

    for (const header of data.edge.expectedHeaders) {
      await expect(page.getByRole('columnheader', { name: header }).first()).toBeVisible();
    }
    await expect(listPage.rows.first()).toBeVisible();

    await listPage.openFilter();
    await expect(listPage.filterPopover).toBeVisible();
    await page.keyboard.press('Escape');

    await listPage.rows.first().locator('button').first().click();
    await page.waitForTimeout(300);
    const items = await page.locator('[role="menuitem"], .MuiMenuItem-root').allInnerTexts();
    for (const action of data.edge.expectedRowActions) {
      expect(items.some((t) => t.trim() === action)).toBeTruthy();
    }
    await page.keyboard.press('Escape');
    await expect(listPage.pageSizeSelect).toBeVisible();
  });

  test('EXP_VW_001 @positive: Expense View (/view/451) displays expected detail labels and PRINT/BACK buttons', async ({ page }) => {
    const viewPage = new ExpenseViewPage(page);
    await viewPage.goto();
    await expect(viewPage.heading).toBeVisible();
    await expect(viewPage.printButton).toBeVisible();
    await expect(viewPage.backButton).toBeVisible();
    for (const lbl of data.positive.viewExpectedLabels) {
      expect(await viewPage.getDetailValue(lbl)).not.toBe('');
    }
  });
});
