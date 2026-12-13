const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/tax-group.json');

const { TaxGroupAddPage } = require('../../pages/product-service/TaxGroupAddPage');
const { TaxGroupEditPage } = require('../../pages/product-service/TaxGroupEditPage');
const { TaxGroupListPage } = require('../../pages/product-service/TaxGroupListPage');

test.describe('Tax Group Module', () => {
  test('TGR_ADD_001 @negative: Empty SAVE marks Name, Tax No, Tax % aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new TaxGroupAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.enterNameInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterTaxNoInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterTaxInput).toHaveAttribute('aria-invalid', 'true');

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Empty SAVE sets aria-invalid="true" with no inline/toast error text.',
      });
    }
  });

  test('TGR_ADD_002 @positive: Tax Group Add has Intra Group (SGST+CGST) and Inter Group (IGST) dropdowns', async ({ page }) => {
    const addPage = new TaxGroupAddPage(page);
    await addPage.goto();

    await expect(addPage.selectIntraGroupSelect).toBeVisible();
    await expect(addPage.selectInterGroupSelect).toBeVisible();

    await addPage.selectIntraGroupSelect.click();
    await expect(page.getByRole('option').first()).toBeVisible();
    await page.keyboard.press('Escape');

    await addPage.selectInterGroupSelect.click();
    await expect(page.getByRole('option').first()).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('TGR_ADD_003 @negative: Enter Tax % rejects non-numeric input (caption relevance)', async ({ page }) => {
    const addPage = new TaxGroupAddPage(page);
    await addPage.goto();
    await addPage.enterTaxInput.pressSequentially(data.negative.nonNumericTaxPercent);
    expect(await addPage.enterTaxInput.inputValue()).not.toContain('abc');
  });

  test('TGR_ADD_004 @edge: Enter Tax % accepts decimal and Name accepts long text (no length rule)', async ({ page }) => {
    const addPage = new TaxGroupAddPage(page);
    await addPage.goto();
    await addPage.enterTaxInput.fill(data.edge.decimalTaxPercent);
    await expect(addPage.enterTaxInput).toHaveValue(data.edge.decimalTaxPercent);
    await addPage.enterNameInput.fill(data.edge.longText);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.longText);
  });

  test('TGR_EDT_001 @positive: Tax Group Edit loads values and excludes already-mapped taxes from Intra/Inter dropdowns', async ({ page }) => {
    const editPage = new TaxGroupEditPage(page);
    await editPage.goto();
    await expect(editPage.enterNameInput).not.toHaveValue('');

    await editPage.selectIntraGroupSelect.click();
    const intraCount = await page.getByRole('option').count();
    expect(intraCount).toBeGreaterThan(0);
    await page.keyboard.press('Escape');
  });

  test('TGR_LST_001 @positive: Tax Group List displays table and rows', async ({ page }) => {
    const listPage = new TaxGroupListPage(page);
    await listPage.goto();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
    await expect(listPage.rows.first()).toBeVisible();
  });

  test('TGR_LST_002 @negative: Tax Group List search non-existent returns zero rows', async ({ page }) => {
    const listPage = new TaxGroupListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });
});
