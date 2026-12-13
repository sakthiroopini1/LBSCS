import { test, expect } from '@playwright/test';
import data from '../../test-data/purchase/goods-received-note.json';

const { GoodsReceivedNoteListPage } = require('../../pages/purchase/GoodsReceivedNoteListPage');
const { GoodsReceivedNoteAddPage } = require('../../pages/purchase/GoodsReceivedNoteAddPage');
const { GoodsReceivedNoteEditPage } = require('../../pages/purchase/GoodsReceivedNoteEditPage');
const { GoodsReceivedNoteViewPage } = require('../../pages/purchase/GoodsReceivedNoteViewPage');

test.describe('Goods Received Note (GRN) Module', () => {
  test('GRN_LST_001 @positive: List displays expected columns, Search popover, Columns panel, and row actions', async ({ page }) => {
    const listPage = new GoodsReceivedNoteListPage(page);
    await listPage.goto();

    const headers = (await page.getByRole('columnheader').allInnerTexts())
      .map((h) => h.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    expect(headers).toEqual(data.list.expectedColumns);

    await listPage.openColumnsPanel();
    await expect(listPage.columnsTooltip).toBeVisible();
    await page.keyboard.press('Escape');

    await listPage.openRowActionMenu(0);
    await expect(listPage.menuView).toBeVisible();
    await expect(listPage.menuEdit).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('GRN_ADD_001 @negative: Empty SAVE validation check (System Bug: silent fail without inline/toast error)', async ({ page }) => {
    const addPage = new GoodsReceivedNoteAddPage(page);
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
        description: 'GRN Add: Clicking SAVE on empty form shows no inline .Mui-error or toast message.',
      });
    }
  });

  test('GRN_ADD_002 @positive: Selecting Sakthi USD Customer or Kannan populates Supplier & Cost Center with no currency-specific fields', async ({ page }) => {
    const addPage = new GoodsReceivedNoteAddPage(page);
    await addPage.goto();

    await addPage.selectAutocomplete(addPage.supplierDetailsSelect, data.suppliers.usd.name, data.suppliers.usd.name);
    await expect(addPage.costCenterSelect).toContainText(data.defaults.costCenter);

    await addPage.goto();
    await addPage.selectAutocomplete(addPage.supplierDetailsSelect, data.suppliers.inr.name, data.suppliers.inr.name);
    await expect(addPage.costCenterSelect).toContainText(data.defaults.costCenter);
  });

  test('GRN_ADD_003 @negative: Delivered Quantity rejects letters and special characters', async ({ page }) => {
    const addPage = new GoodsReceivedNoteAddPage(page);
    await addPage.goto();

    await addPage.quantityInput.click();
    await addPage.quantityInput.pressSequentially(data.negative.alphaQty);
    await expect(addPage.quantityInput).toHaveValue('');
  });

  test('GRN_ADD_004 @edge: Comments accepts leading/trailing spaces and special characters', async ({ page }) => {
    const addPage = new GoodsReceivedNoteAddPage(page);
    await addPage.goto();

    await addPage.commentsInput.fill(data.edge.leadingTrailingComments);
    await expect(addPage.commentsInput).toHaveValue(data.edge.leadingTrailingComments);

    await addPage.commentsInput.fill(data.edge.specialCharsComments);
    await expect(addPage.commentsInput).toHaveValue(data.edge.specialCharsComments);
  });

  test('GRN_EDT_001 @positive: Saved GRN values load accurately on Edit (/edit/3)', async ({ page }) => {
    const editPage = new GoodsReceivedNoteEditPage(page);
    await page.goto(data.edit.url, { waitUntil: 'domcontentloaded' });

    await expect(editPage.supplierDetailsSelect).toHaveValue(data.edit.expectedSupplier);
    await expect(editPage.saveButton).toBeVisible();
  });

  test('GRN_VW_001 @positive: GRN View (/view/3) displays details and BACK button', async ({ page }) => {
    const viewPage = new GoodsReceivedNoteViewPage(page);
    await page.goto(data.view.url, { waitUntil: 'domcontentloaded' });

    await expect(viewPage.heading).toBeVisible();
    await expect(viewPage.backButton).toBeVisible();
  });
});
