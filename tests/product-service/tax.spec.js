const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/tax.json');

const { TaxAddPage } = require('../../pages/product-service/TaxAddPage');
const { TaxEditPage } = require('../../pages/product-service/TaxEditPage');
const { TaxListPage } = require('../../pages/product-service/TaxListPage');

test.describe('Tax Module', () => {
  test('TAX_ADD_001 @negative: Empty SAVE marks Name, Tax No, Tax % aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new TaxAddPage(page);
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

  test('TAX_ADD_002 @positive: Create new Tax with valid Tax Type*, Name, Tax No, and Tax %', async ({ page }) => {
    const addPage = new TaxAddPage(page);
    await addPage.goto();
    const ts = Date.now();
    await addPage.fillForm({
      taxTypeSelect: data.positive.taxType,
      enterNameInput: `${data.positive.namePrefix}${ts}`,
      enterTaxNoInput: `${data.positive.taxNoPrefix}${String(ts).slice(-4)}`,
      enterTaxInput: data.positive.taxPercent,
    });
    await addPage.save();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/#\/tax\/list/);
  });

  test('TAX_ADD_003 @negative: Enter Tax % rejects non-numeric input (caption relevance)', async ({ page }) => {
    const addPage = new TaxAddPage(page);
    await addPage.goto();
    await addPage.enterTaxInput.pressSequentially(data.negative.nonNumericTaxPercent);
    expect(await addPage.enterTaxInput.inputValue()).not.toContain('abc');
  });

  test('TAX_ADD_004 @edge: Enter Tax % accepts decimal and Name accepts long text (no length rule)', async ({ page }) => {
    const addPage = new TaxAddPage(page);
    await addPage.goto();
    await addPage.enterTaxInput.fill(data.edge.decimalTaxPercent);
    await expect(addPage.enterTaxInput).toHaveValue(data.edge.decimalTaxPercent);
    await addPage.enterNameInput.fill(data.edge.longText);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.longText);
  });

  test('TAX_EDT_001 @positive: Tax Edit loads saved values and persists updates after reload', async ({ page }) => {
    const editPage = new TaxEditPage(page);
    await editPage.goto();
    await expect(editPage.enterNameInput).not.toHaveValue('');
    await editPage.enterTaxInput.fill(data.edit.updatedTaxPercent);
    await editPage.save();
    await page.waitForTimeout(1000);
    await editPage.goto();
    await expect(editPage.enterTaxInput).toHaveValue(data.edit.updatedTaxPercent);
  });

  test('TAX_LST_001 @positive: Tax List displays table and rows', async ({ page }) => {
    const listPage = new TaxListPage(page);
    await listPage.goto();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
    await expect(listPage.rows.first()).toBeVisible();
  });

  test('TAX_LST_002 @negative: Tax List search non-existent returns zero rows', async ({ page }) => {
    const listPage = new TaxListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });
});
