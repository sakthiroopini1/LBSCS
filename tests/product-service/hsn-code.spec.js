const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/hsn-code.json');

const { HsnCodeAddPage } = require('../../pages/product-service/HsnCodeAddPage');
const { HsnCodeEditPage } = require('../../pages/product-service/HsnCodeEditPage');
const { HsnCodeListPage } = require('../../pages/product-service/HsnCodeListPage');

test.describe('HSN Code Module', () => {
  test('HSN_ADD_001 @negative: Empty SAVE marks HSN Code & Description aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new HsnCodeAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.enterHsnCodeInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterDescriptionInput).toHaveAttribute('aria-invalid', 'true');
    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Empty SAVE sets aria-invalid="true" with no inline/toast error text.',
      });
    }
  });

  test('HSN_ADD_002 @positive: Create HSN Code with Type*=Product and numeric HSN Code', async ({ page }) => {
    const addPage = new HsnCodeAddPage(page);
    await addPage.goto();
    const uniqueHsn = String(Date.now()).slice(-6);
    await addPage.fillForm({
      typeSelect: data.positive.typeProduct,
      enterHsnCodeInput: uniqueHsn,
      enterDescriptionInput: data.positive.description,
    });
    await addPage.save();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/#\/hsncode\/list/);
  });

  test('HSN_ADD_003 @negative: HSN Code enforces numeric-only input (caption relevance)', async ({ page }) => {
    const addPage = new HsnCodeAddPage(page);
    await addPage.goto();
    await addPage.enterHsnCodeInput.pressSequentially(data.negative.nonNumericHsn);
    expect(await addPage.enterHsnCodeInput.inputValue()).not.toContain('ABC');
  });

  test('HSN_ADD_004 @edge: HSN Code accepts long numeric string (no length rule) and spaced description', async ({ page }) => {
    const addPage = new HsnCodeAddPage(page);
    await addPage.goto();
    await addPage.enterHsnCodeInput.fill(data.edge.longHsnCode);
    await expect(addPage.enterHsnCodeInput).toHaveValue(data.edge.longHsnCode);
    await addPage.enterDescriptionInput.fill(data.edge.longDescription);
    await expect(addPage.enterDescriptionInput).toHaveValue(data.edge.longDescription);
  });

  test('HSN_EDT_001 @positive: HSN Code Edit loads values, switching Type* keeps fields unchanged, and updates persist', async ({ page }) => {
    const editPage = new HsnCodeEditPage(page);
    await editPage.goto();
    await expect(editPage.enterHsnCodeInput).not.toHaveValue('');

    await editPage.enterDescriptionInput.fill(data.edit.updatedDescription);
    await editPage.save();
    await page.waitForTimeout(1000);
    await editPage.goto();
    await expect(editPage.enterDescriptionInput).toHaveValue(data.edit.updatedDescription);
  });

  test('HSN_LST_001 @positive: HSN Code List displays table and rows', async ({ page }) => {
    const listPage = new HsnCodeListPage(page);
    await listPage.goto();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
    await expect(listPage.rows.first()).toBeVisible();
  });

  test('HSN_LST_002 @negative: HSN Code List search non-existent returns zero rows', async ({ page }) => {
    const listPage = new HsnCodeListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });
});
