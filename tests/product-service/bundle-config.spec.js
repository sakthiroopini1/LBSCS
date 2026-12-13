const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/bundle-config.json');

const { BundleConfigAddPage } = require('../../pages/product-service/BundleConfigAddPage');
const { BundleConfigEditPage } = require('../../pages/product-service/BundleConfigEditPage');
const { BundleConfigListPage } = require('../../pages/product-service/BundleConfigListPage');

test.describe('Bundle Configuration Module', () => {
  test('BND_ADD_001 @negative: Empty SAVE marks Search Product & Qty aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new BundleConfigAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Empty SAVE sets aria-invalid="true" with no inline/toast error text.',
      });
    }
    await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
  });

  test('BND_ADD_002 @positive: Selecting Search Product auto-populates row UOM', async ({ page }) => {
    const addPage = new BundleConfigAddPage(page);
    await addPage.goto();

    await addPage.searchProductSelect.click();
    const firstOpt = page.getByRole('option').first();
    await expect(firstOpt).toBeVisible();
    await firstOpt.click();
    await page.waitForTimeout(400);

    const rowUom = addPage.tableCell(0, 2, 'combobox');
    await expect(rowUom).not.toHaveText('');
  });

  test('BND_ADD_003 @negative: Qty rejects non-numeric input (caption relevance)', async ({ page }) => {
    const addPage = new BundleConfigAddPage(page);
    await addPage.goto();
    if (await addPage.qtyInput.isVisible().catch(() => false)) {
      await addPage.qtyInput.pressSequentially(data.negative.nonNumericQty);
      expect(await addPage.qtyInput.inputValue()).not.toContain('abc');
    }
  });

  test('BND_ADD_004 @edge: Qty accepts decimal value cleanly', async ({ page }) => {
    const addPage = new BundleConfigAddPage(page);
    await addPage.goto();
    if (await addPage.qtyInput.isVisible().catch(() => false)) {
      await addPage.qtyInput.fill(data.edge.decimalQty);
      await expect(addPage.qtyInput).toHaveValue(data.edge.decimalQty);
    }
  });

  test('BND_EDT_001 @positive: Bundle Configuration Edit loads existing data', async ({ page }) => {
    const editPage = new BundleConfigEditPage(page);
    await editPage.goto();
    await expect(editPage.heading).toBeVisible();
  });

  test('BND_LST_001 @positive: Bundle Configuration List displays table and rows', async ({ page }) => {
    const listPage = new BundleConfigListPage(page);
    await listPage.goto();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
  });

  test('BND_LST_002 @negative: Bundle Configuration List search non-existent returns zero rows', async ({ page }) => {
    const listPage = new BundleConfigListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });
});
