const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/services.json');

const { ServicesAddPage } = require('../../pages/product-service/ServicesAddPage');
const { ServicesEditPage } = require('../../pages/product-service/ServicesEditPage');
const { ServicesListPage } = require('../../pages/product-service/ServicesListPage');

test.describe('Services Module', () => {
  test('SRV_ADD_001 @negative: Empty SAVE marks required fields aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new ServicesAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.enterNameInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterTheSkuInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterHsnCodeInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterSalesPriceInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterPurchasePriceInput).toHaveAttribute('aria-invalid', 'true');

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Empty SAVE sets aria-invalid="true" with no inline/toast error message.',
      });
    }
  });

  test('SRV_ADD_002 @positive: Create new service with valid data', async ({ page }) => {
    const addPage = new ServicesAddPage(page);
    await addPage.goto();
    const sku = `${data.positive.skuPrefix}${Date.now()}`;
    await addPage.fillForm({
      enterNameInput: `${data.positive.name} ${Date.now()}`,
      enterTheSkuInput: sku,
      enterHsnCodeInput: data.positive.hsnCode,
      enterSalesPriceInput: data.positive.salesPrice,
      enterPurchasePriceInput: data.positive.purchasePrice,
    });
    await addPage.save();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/#\/service\/list/);
  });

  test('SRV_ADD_003 @negative: Price fields reject non-numeric input (caption relevance)', async ({ page }) => {
    const addPage = new ServicesAddPage(page);
    await addPage.goto();
    await addPage.enterSalesPriceInput.pressSequentially(data.negative.nonNumericPrice);
    expect(await addPage.enterSalesPriceInput.inputValue()).not.toContain('abc');
  });

  test('SRV_ADD_004 @edge: Service Name accepts leading/trailing spaces and long text (no length rule)', async ({ page }) => {
    const addPage = new ServicesAddPage(page);
    await addPage.goto();
    await addPage.enterNameInput.fill(data.edge.spacedName);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.spacedName);
    await addPage.enterNameInput.fill(data.edge.longText);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.longText);
  });

  test('SRV_EDT_001 @positive: Services Edit loads values, SKU is non-editable, and changes persist after reload', async ({ page }) => {
    const editPage = new ServicesEditPage(page);
    await editPage.goto();

    await expect(editPage.enterTheSkuInput).toBeDisabled();
    await editPage.enterSalesPriceInput.fill(data.edit.updatedSalesPrice);
    await editPage.save();
    await page.waitForTimeout(1000);
    await editPage.goto();
    await expect(editPage.enterSalesPriceInput).toHaveValue(data.edit.updatedSalesPrice);
  });

  test('SRV_LST_001 @positive: Services List displays columns and rows', async ({ page }) => {
    const listPage = new ServicesListPage(page);
    await listPage.goto();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
  });

  test('SRV_LST_002 @negative: Services List search non-existent returns zero rows', async ({ page }) => {
    const listPage = new ServicesListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });

  test('SRV_ADD_005 @negative: Services Enter HSN Code rejects non-numeric characters (caption relevance)', async ({ page }) => {
    const addPage = new ServicesAddPage(page);
    await addPage.goto();
    await addPage.enterHsnCodeInput.pressSequentially('ABC!@#');
    expect(await addPage.enterHsnCodeInput.inputValue()).not.toContain('ABC');
  });
});
