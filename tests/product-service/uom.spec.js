const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/uom.json');

const { UomAddPage } = require('../../pages/product-service/UomAddPage');
const { UomEditPage } = require('../../pages/product-service/UomEditPage');
const { UomListPage } = require('../../pages/product-service/UomListPage');

test.describe('UOM Module', () => {
  test('UOM_ADD_001 @negative: Empty SAVE marks Enter Name aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new UomAddPage(page);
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

  test('UOM_ADD_002 @positive: Create new UOM with valid name and optional notes', async ({ page }) => {
    const addPage = new UomAddPage(page);
    await addPage.goto();
    await addPage.fillForm({
      enterNameInput: `${data.positive.namePrefix}${Date.now()}`,
      enterNotesInput: data.positive.notes,
    });
    await addPage.save();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/#\/uom\/list/);
  });

  test('UOM_ADD_003 @edge: UOM Name accepts leading/trailing spaces, special chars, and long text (no length rule)', async ({ page }) => {
    const addPage = new UomAddPage(page);
    await addPage.goto();
    await addPage.enterNameInput.fill(data.edge.spacedName);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.spacedName);
    await addPage.enterNameInput.fill(data.edge.longText);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.longText);
  });

  test('UOM_EDT_001 @positive: UOM Edit loads saved values and persists updates after reload', async ({ page }) => {
    const editPage = new UomEditPage(page);
    await editPage.goto();
    await expect(editPage.enterNameInput).not.toHaveValue('');
    await editPage.enterNotesInput.fill(data.edit.updatedNotes);
    await editPage.save();
    await page.waitForTimeout(1000);
    await editPage.goto();
    await expect(editPage.enterNotesInput).toHaveValue(data.edit.updatedNotes);
  });

  test('UOM_LST_001 @positive: UOM List renders table columns and rows', async ({ page }) => {
    const listPage = new UomListPage(page);
    await listPage.goto();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
    await expect(listPage.rows.first()).toBeVisible();
  });

  test('UOM_LST_002 @negative: UOM List search non-existent returns zero rows', async ({ page }) => {
    const listPage = new UomListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });

  test('UOM_ADD_004 @edge: Duplicate UOM Name saves without showing an error', async ({ page }) => {
    const dupName = `QA_UOM_DUP_${Date.now()}`;
    const addPage = new UomAddPage(page);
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
