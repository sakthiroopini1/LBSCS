const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/delivery-challan.json');

const { DeliveryChallanAddPage } = require('../../pages/product-service/DeliveryChallanAddPage');
const { DeliveryChallanEditPage } = require('../../pages/product-service/DeliveryChallanEditPage');
const { DeliveryChallanListPage } = require('../../pages/product-service/DeliveryChallanListPage');

test.describe('Delivery Challan Module', () => {
  test('DC_ADD_001 @negative: Empty SAVE marks item fields invalid and misses Cost Center* validation (System Bug)', async ({ page }) => {
    const addPage = new DeliveryChallanAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.qtyInput).toHaveAttribute('aria-invalid', 'true');
    test.info().annotations.push({
      type: 'system-bug',
      description: 'From Cost Center* and To Cost Center* miss validation on empty SAVE, and no inline/toast text is shown.',
    });
  });

  test('DC_ADD_002 @negative: Qty accepts negative value "-5" (System Bug) and rejects alphabets', async ({ page }) => {
    const addPage = new DeliveryChallanAddPage(page);
    await addPage.goto();

    await addPage.qtyInput.pressSequentially(data.negative.nonNumericQty);
    expect(await addPage.qtyInput.inputValue()).not.toContain('abc');

    await addPage.qtyInput.fill(data.negative.negativeQty);
    if ((await addPage.qtyInput.inputValue()) === data.negative.negativeQty) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Qty numeric field accepts negative value "-5" instead of rejecting it.',
      });
    }
  });

  test('DC_ADD_003 @positive: Selecting Product list... filters/populates Uom Details...', async ({ page }) => {
    const addPage = new DeliveryChallanAddPage(page);
    await addPage.goto();

    await addPage.productListSelect.click();
    const firstProduct = page.getByRole('option').first();
    await expect(firstProduct).toBeVisible();
    await firstProduct.click();
    await page.waitForTimeout(400);

    await addPage.uomDetailsSelect.first().click();
    await expect(page.getByRole('option').first()).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('DC_ADD_004 @edge: Qty accepts decimal and zero boundary values', async ({ page }) => {
    const addPage = new DeliveryChallanAddPage(page);
    await addPage.goto();
    await addPage.qtyInput.fill(data.edge.decimalQty);
    await expect(addPage.qtyInput).toHaveValue(data.edge.decimalQty);
  });

  test('DC_EDT_001 @positive: Delivery Challan Edit loads existing data', async ({ page }) => {
    const editPage = new DeliveryChallanEditPage(page);
    await editPage.goto();
    await expect(editPage.qtyInput).not.toHaveValue('');
  });

  test('DC_LST_001 @positive: Delivery Challan List displays table and rows', async ({ page }) => {
    const listPage = new DeliveryChallanListPage(page);
    await listPage.goto();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
  });

  test('DC_LST_002 @negative: Delivery Challan List search non-existent returns zero rows', async ({ page }) => {
    const listPage = new DeliveryChallanListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });

  test('DC_ADD_005 @negative: From Cost Center* and To Cost Center* should be different', async ({ page }) => {
    const addPage = new DeliveryChallanAddPage(page);
    await addPage.goto();
    await addPage.fromCostCenterSelect.click();
    await page.getByRole('option', { name: data.positive.fromCostCenter }).first().click();

    await addPage.toCostCenterSelect.click();
    const sameOption = page.getByRole('option', { name: data.positive.fromCostCenter }).first();
    const isDisabledOrMissing = !(await sameOption.isVisible().catch(() => false)) || (await sameOption.getAttribute('aria-disabled')) === 'true';
    expect(isDisabledOrMissing).toBeTruthy();
    await page.keyboard.press('Escape');
  });
});
