const { test, expect } = require('@playwright/test');
const data = require('../../test-data/bank-cash/internal-bank.json');
const { InternalBankAddPage } = require('../../pages/bank-cash/InternalBankAddPage');
const { InternalBankListPage } = require('../../pages/bank-cash/InternalBankListPage');
const { InternalBankViewPage } = require('../../pages/bank-cash/InternalBankViewPage');
const { AccountAddPage } = require('../../pages/bank-cash/AccountAddPage');
const { AccountListPage } = require('../../pages/bank-cash/AccountListPage');
const {
  uniqueTag,
  annotateBug,
  selectDropdownOption,
  getDropdownOptions,
} = require('../../utils/bankCashHelpers');

test.describe('Bank & Cash — Internal Bank Transfer Module', () => {
  test('IBT_ADD_001 @negative: Empty SAVE marks required fields invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new InternalBankAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.selectFromAccountSelect).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.selectToAccountSelect).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.fromAmountInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.descriptionInput).toHaveAttribute('aria-invalid', 'true');

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      annotateBug(
        test.info(),
        'system-bug',
        'Internal Bank Add: Empty SAVE sets aria-invalid="true" with zero inline helper text or toast alerts.'
      );
    }
    annotateBug(
      test.info(),
      'accessibility-defect',
      'Internal Bank Add: Payment Mode*, Cost Center*, and Currency MUI Select comboboxes have no accessible aria-label.'
    );
  });

  test('IBT_ADD_002 @negative: From Amount accepts negative value -5 & non-bank entries appear in Account dropdowns (System Bugs)', async ({ page }) => {
    const addPage = new InternalBankAddPage(page);
    await addPage.goto();

    await addPage.fromAmountInput.fill(data.negative.negativeAmount);
    if ((await addPage.fromAmountInput.inputValue()) === data.negative.negativeAmount) {
      annotateBug(test.info(), 'system-bug', 'Internal Bank Add: From Amount accepted negative value "-5".');
    }

    const fromOptions = await getDropdownOptions(page, addPage.selectFromAccountSelect);
    const nonBankFound = data.negative.nonBankOptions.filter((opt) =>
      fromOptions.some((o) => o.toLowerCase().includes(opt.toLowerCase()))
    );
    if (nonBankFound.length > 0) {
      annotateBug(
        test.info(),
        'system-bug',
        `Internal Bank Add: Non-bank entries found in From/To Account dropdown: ${nonBankFound.join(', ')}.`
      );
    }
  });

  test('IBT_ADD_003 @edge: Exchange strips minus sign; Payment Mode = Cheque reveals no extra fields; Description edge inputs & RESET', async ({ page }) => {
    const addPage = new InternalBankAddPage(page);
    await addPage.goto();

    await addPage.exchangeInput.fill(data.negative.negativeExchange);
    expect(await addPage.exchangeInput.inputValue()).not.toContain('-');

    const beforeCount = await page.locator('main input, main textarea').count();
    await selectDropdownOption(page, addPage.paymentModeSelect, data.positive.paymentModeCheque);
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

  test('IBT_ADD_004 @positive: Same-currency transfer hides Exchange; cross-currency (USD->INR) auto-fills currencies & auto-calculates To Amount', async ({ page }) => {
    const accAdd = new AccountAddPage(page);
    const accList = new AccountListPage(page);
    const ibtAdd = new InternalBankAddPage(page);
    const ibtList = new InternalBankListPage(page);

    const inrAcc1 = uniqueTag('QA_IBT_INR1');
    const inrAcc2 = uniqueTag('QA_IBT_INR2');
    const usdAcc = uniqueTag('QA_IBT_USD');
    const transferDesc = uniqueTag('QA_BC_IBT_FX');

    // Create 2 INR accounts and 1 USD account for clean, deterministic testing
    for (const [name, curr] of [
      [inrAcc1, 'INR'],
      [inrAcc2, 'INR'],
      [usdAcc, 'USD'],
    ]) {
      await accAdd.goto();
      await expect(accAdd.enterNameInput).toBeVisible({ timeout: 10000 });
      await selectDropdownOption(page, accAdd.currencySelect, new RegExp(`^${curr}`, 'i'));
      await accAdd.fillForm({
        enterNameInput: name,
        initialBalanceInput: '5000',
        enterAccountNumberInput: String(Date.now()).slice(-8),
      });
      await accAdd.save();
      await expect(page).toHaveURL(/#\/account\/list/, { timeout: 15000 });
      await page.waitForTimeout(400);
    }

    // 1. Same-currency (INR -> INR): Exchange & 2nd Currency/To Amount collapse into single Amount field
    await ibtAdd.goto();
    await selectDropdownOption(page, ibtAdd.selectFromAccountSelect, inrAcc1);
    await selectDropdownOption(page, ibtAdd.selectToAccountSelect, inrAcc2);
    await page.waitForTimeout(500);
    await expect(ibtAdd.currencySelect).toContainText('INR');
    await expect(ibtAdd.exchangeInput).toBeHidden();
    await expect(ibtAdd.currencySelect2).toBeHidden();

    // 2. Cross-currency (USD -> INR): Exchange visible/editable & To Amount auto-calculated
    await selectDropdownOption(page, ibtAdd.selectFromAccountSelect, usdAcc);
    await selectDropdownOption(page, ibtAdd.selectToAccountSelect, inrAcc1);
    await page.waitForTimeout(500);
    await expect(ibtAdd.currencySelect).toContainText('USD');
    await expect(ibtAdd.currencySelect2).toContainText('INR');
    await expect(ibtAdd.exchangeInput).toBeVisible();

    await selectDropdownOption(page, ibtAdd.paymentModeSelect, data.positive.paymentModeCash);
    await selectDropdownOption(page, ibtAdd.costCenterSelect, data.positive.costCenter);
    await ibtAdd.fromAmountInput.fill(data.positive.fromAmount);
    await ibtAdd.exchangeInput.fill(data.positive.exchangeRate);
    await ibtAdd.descriptionInput.fill(transferDesc);
    await page.waitForTimeout(400);

    const toAmt = await ibtAdd.toAmountInput.inputValue();
    expect(parseFloat(toAmt)).toBeCloseTo(parseFloat(data.positive.expectedToAmount), 1);

    await ibtAdd.save();
    await page.waitForTimeout(1200);
    await expect(page).toHaveURL(/#\/bank_transfer\/list/);

    // Delete created transfer
    const row = ibtList.rows.filter({ hasText: transferDesc }).first();
    if (await row.isVisible({ timeout: 5000 }).catch(() => false)) {
      await ibtList.openRowAction(transferDesc, 'Delete');
      await page.waitForTimeout(500);
      const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
      if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await confirmBtn.click();
        await page.waitForTimeout(700);
      }
    }

    // Clean up temporary QA accounts
    for (const name of [inrAcc1, inrAcc2, usdAcc]) {
      await accList.goto();
      await accList.search(name);
      await page.waitForTimeout(700);
      if (await accList.rows.filter({ hasText: name }).first().isVisible({ timeout: 3000 }).catch(() => false)) {
        await accList.openRowAction(name, 'Delete');
        await page.waitForTimeout(500);
        const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
        if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await confirmBtn.click();
          await page.waitForTimeout(700);
        }
      }
    }
  });

  test('IBT_LST_001 @positive: Internal Bank List renders columns, rows, filter popover, pagination, and View/Delete row actions', async ({ page }) => {
    const listPage = new InternalBankListPage(page);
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

  test('IBT_VW_001 @positive: Internal Bank View (/view/68) displays currency conversion details and BACK button', async ({ page }) => {
    const viewPage = new InternalBankViewPage(page);
    await viewPage.goto();
    await expect(viewPage.heading).toBeVisible();
    await expect(viewPage.backButton).toBeVisible();
    for (const lbl of data.positive.viewExpectedLabels) {
      expect(await viewPage.getDetailValue(lbl)).not.toBe('');
    }
  });
});
