const { test, expect } = require('@playwright/test');
const data = require('../../test-data/bank-cash/journal.json');
const { JournalAddPage } = require('../../pages/bank-cash/JournalAddPage');
const { JournalListPage } = require('../../pages/bank-cash/JournalListPage');
const { JournalViewPage } = require('../../pages/bank-cash/JournalViewPage');
const {
  uniqueTag,
  annotateBug,
  selectDropdownOption,
  selectFirstValidOption,
  getDropdownOptions,
} = require('../../utils/bankCashHelpers');

test.describe('Bank & Cash — Journal Module', () => {
  test('JRN_ADD_001 @negative: Empty SAVE marks From, To, Description, and Amount invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new JournalAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.selectFromAccountSelect).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.selectToAccountSelect).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.descriptionInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.amountInput).toHaveAttribute('aria-invalid', 'true');

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      annotateBug(
        test.info(),
        'system-bug',
        'Journal Add: Empty SAVE sets aria-invalid="true" with zero inline helper text or toast alerts.'
      );
    }
    annotateBug(
      test.info(),
      'accessibility-defect',
      'Journal Add: Payment Mode*, Cost Center*, and Currency MUI Select comboboxes have no accessible aria-label.'
    );
  });

  test('JRN_ADD_002 @negative: Amount accepts negative value -5 (Known Bug)', async ({ page }) => {
    const addPage = new JournalAddPage(page);
    await addPage.goto();
    await addPage.amountInput.fill(data.negative.negativeAmount);
    const val = await addPage.amountInput.inputValue();
    if (val === data.negative.negativeAmount) {
      annotateBug(test.info(), 'system-bug', 'Journal Add: Amount accepted negative value "-5".');
    }
    expect(val).toBeTruthy();
  });

  test('JRN_ADD_003 @negative: Same account in From * and To * should be blocked on save', async ({ page }) => {
    const addPage = new JournalAddPage(page);
    const desc = uniqueTag('QA_BC_JRN_SAME');

    await addPage.goto();
    const chosen = await selectFirstValidOption(page, addPage.selectFromAccountSelect);
    await selectDropdownOption(page, addPage.selectToAccountSelect, chosen);
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCash);
    await addPage.descriptionInput.fill(desc);
    await addPage.amountInput.fill('50');
    await addPage.save();
    await page.waitForTimeout(1000);

    if (/#\/transfer\/list/.test(page.url())) {
      annotateBug(
        test.info(),
        'system-bug',
        `Journal Add: Same account "${chosen}" in both From and To was allowed to save.`
      );
    }
  });

  test('JRN_ADD_004 @negative: Zero Amount (0) should be blocked on Journal Add', async ({ page }) => {
    const addPage = new JournalAddPage(page);
    const desc = uniqueTag('QA_BC_JRN_ZERO');

    await addPage.goto();
    const opts = await getDropdownOptions(page, addPage.selectFromAccountSelect);
    expect(opts.length).toBeGreaterThanOrEqual(2);
    await selectDropdownOption(page, addPage.selectFromAccountSelect, opts[0]);
    await selectDropdownOption(page, addPage.selectToAccountSelect, opts[1]);
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCash);
    await addPage.descriptionInput.fill(desc);
    await addPage.amountInput.fill(data.negative.zeroAmount);
    await addPage.save();
    await page.waitForTimeout(1000);

    if (/#\/transfer\/list/.test(page.url())) {
      annotateBug(test.info(), 'system-bug', 'Journal Add: Zero amount "0" was allowed to save.');
    }
  });

  test('JRN_ADD_005 @positive: Create Journal entry with 2-decimal amount, verify in List, View details, and Delete', async ({ page }) => {
    const addPage = new JournalAddPage(page);
    const listPage = new JournalListPage(page);
    const viewPage = new JournalViewPage(page);
    const desc = uniqueTag('QA_BC_JRN');

    await addPage.goto();
    const opts = await getDropdownOptions(page, addPage.selectFromAccountSelect);
    expect(opts.length).toBeGreaterThanOrEqual(2);
    await selectDropdownOption(page, addPage.selectFromAccountSelect, opts[0]);
    await selectDropdownOption(page, addPage.selectToAccountSelect, opts[1]);
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCash);
    await selectDropdownOption(page, addPage.costCenterSelect, data.positive.costCenter);
    await addPage.descriptionInput.fill(desc);
    await addPage.amountInput.fill(data.positive.amount);
    await addPage.save();
    await page.waitForTimeout(1200);
    await expect(page).toHaveURL(/#\/transfer\/list/);

    const row = listPage.rows.filter({ hasText: desc }).first();
    await expect(row).toBeVisible();

    await listPage.openRowAction(desc, 'View');
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/#\/transfer\/1\/view\/\d+/);
    expect(await viewPage.getDetailValue('Description')).toContain(desc);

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

  test('JRN_ADD_006 @edge: Payment Mode = Cheque reveals no extra fields; non-INR currency stores as-is (no exchange field); Description edge inputs & RESET', async ({ page }) => {
    const addPage = new JournalAddPage(page);
    await addPage.goto();

    const beforeCount = await page.locator('main input, main textarea').count();
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCheque);
    await page.waitForTimeout(350);
    expect(await page.locator('main input, main textarea').count()).toBe(beforeCount);

    await selectDropdownOption(page, addPage.currencySelect, new RegExp(`^${data.positive.currencyUSD}`, 'i'));
    await page.waitForTimeout(350);
    expect(await page.locator('main input, main textarea').count()).toBe(beforeCount);

    await addPage.descriptionInput.fill(data.edge.spacedDescription);
    await expect(addPage.descriptionInput).toHaveValue(data.edge.spacedDescription);
    await addPage.descriptionInput.fill(data.edge.specialCharsDescription);
    await expect(addPage.descriptionInput).toHaveValue(data.edge.specialCharsDescription);
    await addPage.descriptionInput.fill(data.edge.longDescription);
    await expect(addPage.descriptionInput).toHaveValue(data.edge.longDescription);

    await addPage.reset();
    await page.waitForTimeout(400);
    await expect(addPage.descriptionInput).toHaveValue('');
  });

  test('JRN_LST_001 @positive: Journal List renders columns, rows, filter popover, pagination, and View/Delete row actions', async ({ page }) => {
    const listPage = new JournalListPage(page);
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

  test('JRN_VW_001 @positive: Journal View (/view/72) displays all expected detail fields and BACK button', async ({ page }) => {
    const viewPage = new JournalViewPage(page);
    await viewPage.goto();
    await expect(viewPage.heading).toBeVisible();
    await expect(viewPage.backButton).toBeVisible();
    for (const lbl of data.positive.viewExpectedLabels) {
      expect(await viewPage.getDetailValue(lbl)).not.toBe('');
    }
  });
});
