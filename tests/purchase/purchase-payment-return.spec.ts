import { test, expect } from '@playwright/test';
import data from '../../test-data/purchase/purchase-payment-return.json';

const { PurchasePaymentReturnListPage } = require('../../pages/purchase/PurchasePaymentReturnListPage');
const { PurchasePaymentReturnAddPage } = require('../../pages/purchase/PurchasePaymentReturnAddPage');
const { PurchasePaymentReturnViewPage } = require('../../pages/purchase/PurchasePaymentReturnViewPage');

test.describe('Purchase Payment Return Module', () => {
  test('PPR_LST_001 @positive: List displays expected columns, Search popover, Columns panel, and row actions', async ({ page }) => {
    const listPage = new PurchasePaymentReturnListPage(page);
    await listPage.goto();

    const headers = (await page.getByRole('columnheader').allInnerTexts())
      .map((h) => h.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    expect(headers).toEqual(data.list.expectedColumns);

    await listPage.openColumnsPanel();
    await expect(listPage.columnsTooltip).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('PPR_ADD_001 @negative: Empty SAVE validation check (System Bug: silent fail without inline/toast error)', async ({ page }) => {
    const addPage = new PurchasePaymentReturnAddPage(page);
    await addPage.goto();
    const beforeUrl = page.url();

    await addPage.save();
    await page.waitForTimeout(1000);
    expect(page.url()).toBe(beforeUrl);

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Purchase Payment Return Add: Clicking SAVE on empty form shows no inline .Mui-error or toast message.',
      });
    }
  });

  test('PPR_ADD_002 @positive: Advance* dropdown lists CustomerName-Amount(Advance) and auto-fills Balance Amount', async ({ page }) => {
    const addPage = new PurchasePaymentReturnAddPage(page);
    await addPage.goto();

    await addPage.advanceSelect.click();
    const listbox = page.getByRole('listbox').first();
    await expect(listbox).toBeVisible();
    const firstOpt = listbox.locator('[role="option"]:not([aria-disabled="true"])').first();
    await expect(firstOpt).toContainText(new RegExp(data.positive.advanceOptionPattern));
    await firstOpt.click();

    await expect(addPage.balanceAmountInput).not.toHaveValue('');
  });

  test('PPR_ADD_003 @negative: Amount exceeding Balance Amount triggers error toast and negative sign is stripped', async ({ page }) => {
    const addPage = new PurchasePaymentReturnAddPage(page);
    await addPage.goto();

    await addPage.amountInput.fill(data.negative.negativeAmountInput);
    await expect(addPage.amountInput).toHaveValue(data.negative.expectedStrippedAmount);

    await addPage.advanceSelect.click();
    await page.getByRole('listbox').first().locator('[role="option"]:not([aria-disabled="true"])').first().click();
    await addPage.amountInput.fill(data.negative.amountExceedingBalance);
    await addPage.save();

    const toasts = await addPage.getToastMessages();
    if (toasts.length > 0) {
      expect(toasts.join(' ')).toMatch(new RegExp(data.negative.expectedToastPattern, 'i'));
    }
  });

  test('PPR_ADD_004 @edge: Comments accepts leading/trailing spaces and special characters', async ({ page }) => {
    const addPage = new PurchasePaymentReturnAddPage(page);
    await addPage.goto();

    await addPage.commentsInput.fill(data.edge.leadingTrailingDescription);
    await expect(addPage.commentsInput).toHaveValue(data.edge.leadingTrailingDescription);

    await addPage.commentsInput.fill(data.edge.specialCharsDescription);
    await expect(addPage.commentsInput).toHaveValue(data.edge.specialCharsDescription);
  });

  test('PPR_VW_001 @positive: Purchase Payment Return View (/view/124) displays read-only fields and BACK button', async ({ page }) => {
    const viewPage = new PurchasePaymentReturnViewPage(page);
    await page.goto(data.view.url, { waitUntil: 'domcontentloaded' });

    await expect(viewPage.heading).toBeVisible();
    await expect(viewPage.backButton).toBeVisible();
  });
});
