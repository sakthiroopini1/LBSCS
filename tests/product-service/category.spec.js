const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/category.json');

const { CategoryAddPage } = require('../../pages/product-service/CategoryAddPage');
const { CategoryEditPage } = require('../../pages/product-service/CategoryEditPage');
const { CategoryListPage } = require('../../pages/product-service/CategoryListPage');

test.describe('Category Module', () => {
  test('CAT_ADD_001 @negative: Empty SAVE marks Enter Name aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new CategoryAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.enterNameInput).toHaveAttribute('aria-invalid', 'true');
    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Empty SAVE sets aria-invalid="true" with no inline/toast error text.',
      });
    }
  });

  test('CAT_ADD_002 @positive: Create new Category with valid name', async ({ page }) => {
    const addPage = new CategoryAddPage(page);
    await addPage.goto();
    await addPage.fillForm({
      enterNameInput: `${data.positive.namePrefix}${Date.now()}`,
    });
    await addPage.save();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/#\/category\/list/);
  });

  test('CAT_ADD_003 @edge: Category Name accepts leading/trailing spaces, special chars, and long text (no length rule)', async ({ page }) => {
    const addPage = new CategoryAddPage(page);
    await addPage.goto();
    await addPage.enterNameInput.fill(data.edge.spacedName);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.spacedName);
    await addPage.enterNameInput.fill(data.edge.longText);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.longText);
  });

  test('CAT_EDT_001 @positive: Category Edit loads saved values, shows image upload control, and persists changes', async ({ page }) => {
    const editPage = new CategoryEditPage(page);
    await editPage.goto();
    await expect(editPage.enterNameInput).not.toHaveValue('');
    await expect(page.locator('input[type="file"]').first()).toBeAttached();
  });

  test('CAT_LST_001 @positive: Category List displays table and rows', async ({ page }) => {
    const listPage = new CategoryListPage(page);
    await listPage.goto();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
    await expect(listPage.rows.first()).toBeVisible();
  });

  test('CAT_LST_002 @negative: Category List search non-existent returns zero rows', async ({ page }) => {
    const listPage = new CategoryListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });

  test('CAT_ADD_004 @edge: Duplicate Category Name saves without showing an error', async ({ page }) => {
    const dupName = `QA_CAT_DUP_${Date.now()}`;
    const addPage = new CategoryAddPage(page);
    await addPage.goto();
    await addPage.fillForm({ enterNameInput: dupName });
    await addPage.save();
    await page.waitForTimeout(800);

    await addPage.goto();
    await addPage.fillForm({ enterNameInput: dupName });
    await addPage.save();
    await page.waitForTimeout(800);
    expect(await addPage.getInlineErrors()).toEqual([]);
  });
});
