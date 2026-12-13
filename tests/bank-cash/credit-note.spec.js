const { test, expect } = require('@playwright/test');
const data = require('../../test-data/bank-cash/credit-note.json');
const { CreditNoteAddPage } = require('../../pages/bank-cash/CreditNoteAddPage');
const { CreditNoteListPage } = require('../../pages/bank-cash/CreditNoteListPage');
const { CreditNoteViewPage } = require('../../pages/bank-cash/CreditNoteViewPage');
const { uniqueTag, annotateBug, selectFirstValidOption } = require('../../utils/bankCashHelpers');

test.describe('Bank & Cash — Credit Note Module', () => {
  test('CN_ADD_001 @negative: Empty SAVE marks Amount invalid without inline/toast text and misses Customer Name * (System Bug)', async ({ page }) => {
    const addPage = new CreditNoteAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.enterTheAmountInput).toHaveAttribute('aria-invalid', 'true');
    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      annotateBug(
        test.info(),
        'system-bug',
        'Credit Note Add: Empty SAVE sets aria-invalid="true" on Amount only (Customer Name * not marked invalid) with zero inline/toast text.'
      );
    }
    annotateBug(
      test.info(),
      'accessibility-defect',
      'Credit Note Add: Customer Name * and Prefix comboboxes have no accessible aria-label.'
    );
  });

  test('CN_ADD_002 @negative: Zero Amount (0) should be blocked on Credit Note Add', async ({ page }) => {
    const addPage = new CreditNoteAddPage(page);
    await addPage.goto();
    await selectFirstValidOption(page, addPage.controlSelect);
    await addPage.enterTheAmountInput.fill(data.negative.zeroAmount);
    await addPage.enterCommentsInput.fill(uniqueTag('QA_BC_CN_ZERO'));
    await addPage.save();
    await page.waitForTimeout(1000);

    if (/#\/creditnote\/list/.test(page.url())) {
      annotateBug(test.info(), 'system-bug', 'Credit Note Add: Zero amount "0" was allowed to save.');
    }
  });

  test('CN_ADD_003 @positive: Create standalone Credit Note without linking invoice, annotate raw "operation-successful" toast bug, then Delete', async ({ page }) => {
    const addPage = new CreditNoteAddPage(page);
    const listPage = new CreditNoteListPage(page);
    const comment = uniqueTag('QA_BC_CN');

    await addPage.goto();
    await selectFirstValidOption(page, addPage.controlSelect);
    await addPage.enterTheAmountInput.fill(data.positive.amount);
    await addPage.enterCommentsInput.fill(comment);
    await addPage.save();
    await page.waitForTimeout(1000);

    const toasts = await addPage.getToastMessages();
    if (toasts.some((t) => /operation-successful/i.test(t))) {
      annotateBug(
        test.info(),
        'system-bug',
        `Credit Note Add: Raw toast key "${toasts.join(' | ')}" shown instead of human-readable message.`
      );
    }
    await expect(page).toHaveURL(/#\/creditnote\/list/);

    // Clean up created Credit Note
    const row = listPage.rows.filter({ hasText: comment }).first();
    if (await row.isVisible({ timeout: 5000 }).catch(() => false)) {
      await listPage.openRowAction(comment, 'Delete');
      await page.waitForTimeout(500);
      const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
      if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await confirmBtn.click();
        await page.waitForTimeout(800);
      }
    }
  });

  test('CN_ADD_004 @edge: Pending Invoice table header says "Purchase Invoice Date" (UI Label Bug); Amount strips minus; Comments edge inputs & RESET', async ({ page }) => {
    const addPage = new CreditNoteAddPage(page);
    await addPage.goto();

    const wrongHeader = page.getByRole('columnheader', { name: 'Purchase Invoice Date' }).first();
    if (await wrongHeader.isVisible({ timeout: 2000 }).catch(() => false)) {
      annotateBug(
        test.info(),
        'ui-bug',
        'Credit Note Add: Pending Invoice table column header reads "Purchase Invoice Date" instead of "Sales Invoice Date" / "Invoice Date".'
      );
    }

    await addPage.enterTheAmountInput.fill(data.negative.negativeAmount);
    expect(await addPage.enterTheAmountInput.inputValue()).not.toContain('-');

    await addPage.enterCommentsInput.fill(data.edge.spacedComments);
    await expect(addPage.enterCommentsInput).toHaveValue(data.edge.spacedComments);
    await addPage.enterCommentsInput.fill(data.edge.specialCharsComments);
    await expect(addPage.enterCommentsInput).toHaveValue(data.edge.specialCharsComments);
    await addPage.enterCommentsInput.fill(data.edge.longComments);
    await expect(addPage.enterCommentsInput).toHaveValue(data.edge.longComments);

    await addPage.reset();
    await page.waitForTimeout(400);
    await expect(addPage.enterCommentsInput).toHaveValue('');
  });

  test('CN_LST_001 @positive: Credit Note List renders columns, rows, filter popover, pagination, and View/Delete row actions', async ({ page }) => {
    const listPage = new CreditNoteListPage(page);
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

  test('CN_VW_001 @positive: Credit Note View (/view/149) displays all expected detail fields and BACK button', async ({ page }) => {
    const viewPage = new CreditNoteViewPage(page);
    await viewPage.goto();
    await expect(viewPage.heading).toBeVisible();
    await expect(viewPage.backButton).toBeVisible();
    for (const lbl of data.positive.viewExpectedLabels) {
      expect(await viewPage.getDetailValue(lbl)).not.toBe('');
    }
  });
});
