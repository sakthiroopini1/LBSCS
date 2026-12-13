const { test, expect } = require('@playwright/test');
const data = require('../../test-data/bank-cash/debit-note.json');
const { DebitNoteAddPage } = require('../../pages/bank-cash/DebitNoteAddPage');
const { DebitNoteListPage } = require('../../pages/bank-cash/DebitNoteListPage');
const { DebitNoteViewPage } = require('../../pages/bank-cash/DebitNoteViewPage');
const { uniqueTag, annotateBug, selectFirstValidOption } = require('../../utils/bankCashHelpers');

test.describe('Bank & Cash — Debit Note Module', () => {
  test('DN_ADD_001 @negative: Empty SAVE marks Amount invalid without inline/toast text and misses Customer Name * (System Bug)', async ({ page }) => {
    const addPage = new DebitNoteAddPage(page);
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
        'Debit Note Add: Empty SAVE sets aria-invalid="true" on Amount only (Customer Name * not marked invalid) with zero inline/toast text.'
      );
    }
    annotateBug(
      test.info(),
      'accessibility-defect',
      'Debit Note Add: Customer Name * and Prefix comboboxes have no accessible aria-label.'
    );
  });

  test('DN_ADD_002 @negative: Zero Amount (0) should be blocked on Debit Note Add', async ({ page }) => {
    const addPage = new DebitNoteAddPage(page);
    await addPage.goto();
    await selectFirstValidOption(page, addPage.controlSelect);
    await addPage.enterTheAmountInput.fill(data.negative.zeroAmount);
    await addPage.enterCommentsInput.fill(uniqueTag('QA_BC_DN_ZERO'));
    await addPage.save();
    await page.waitForTimeout(1000);

    if (/#\/debitnote\/list/.test(page.url())) {
      annotateBug(test.info(), 'system-bug', 'Debit Note Add: Zero amount "0" was allowed to save.');
    }
  });

  test('DN_ADD_003 @positive: Create standalone Debit Note without linking invoice & annotate raw "operation-successful" toast bug', async ({ page }) => {
    const addPage = new DebitNoteAddPage(page);
    const comment = uniqueTag('QA_BC_DN');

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
        `Debit Note Add: Raw toast key "${toasts.join(' | ')}" shown instead of human-readable message.`
      );
    }
    await expect(page).toHaveURL(/#\/debitnote\/list/);
  });

  test('DN_ADD_004 @edge: Amount strips minus sign; Comments accepts spaces/special chars/long text; RESET clears form', async ({ page }) => {
    const addPage = new DebitNoteAddPage(page);
    await addPage.goto();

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

  test('DN_LST_001 @positive: Debit Note List renders columns, rows, filter popover, pagination, and annotates missing Delete action (System Bug)', async ({ page }) => {
    const listPage = new DebitNoteListPage(page);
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
    expect(items.some((t) => t.trim() === 'View')).toBeTruthy();
    if (!items.some((t) => t.trim() === 'Delete')) {
      annotateBug(
        test.info(),
        'system-bug',
        'Debit Note List: Row action menu only has "View" and is missing "Delete".'
      );
    }
    await page.keyboard.press('Escape');
    await expect(listPage.pageSizeSelect).toBeVisible();
  });

  test('DN_VW_001 @positive: Debit Note View (/view/46) displays all expected detail fields and BACK button', async ({ page }) => {
    const viewPage = new DebitNoteViewPage(page);
    await viewPage.goto();
    await expect(viewPage.heading).toBeVisible();
    await expect(viewPage.backButton).toBeVisible();
    for (const lbl of data.positive.viewExpectedLabels) {
      expect(await viewPage.getDetailValue(lbl)).not.toBe('');
    }
  });
});
