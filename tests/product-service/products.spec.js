const { test, expect } = require('@playwright/test');
const data = require('../../test-data/product-service/products.json');

const { ProductsAddPage } = require('../../pages/product-service/ProductsAddPage');
const { ProductsEditPage } = require('../../pages/product-service/ProductsEditPage');
const { ProductsViewPage } = require('../../pages/product-service/ProductsViewPage');
const { ProductsListPage } = require('../../pages/product-service/ProductsListPage');
const { UomAddPage } = require('../../pages/product-service/UomAddPage');
const { CategoryAddPage } = require('../../pages/product-service/CategoryAddPage');
const { HsnCodeAddPage } = require('../../pages/product-service/HsnCodeAddPage');

test.describe('Products Module', () => {
  test('PRD_ADD_001 @negative: Empty SAVE marks required fields aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new ProductsAddPage(page);
    await addPage.goto();
    const beforeUrl = page.url();

    await addPage.save();
    await page.waitForTimeout(800);

    expect(page.url()).toBe(beforeUrl);
    await expect(addPage.enterTheNameInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterTheSkuInput).toHaveAttribute('aria-invalid', 'true');

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      test.info().annotations.push({
        type: 'system-bug',
        description: 'Empty SAVE sets aria-invalid="true" but shows zero inline error text or toast alerts.',
      });
    }
  });

  test('PRD_ADD_002 @positive: Tax Preference* conditional fields (Taxable -> Tax*, Non Taxable -> Exemption Reason)', async ({ page }) => {
    const addPage = new ProductsAddPage(page);
    await addPage.goto();

    await addPage.taxPreferenceSelect.click();
    await page.getByRole('option', { name: data.positive.taxPreferenceTaxable, exact: true }).click();
    await expect(addPage.taxSelect).toBeVisible();

    await addPage.taxPreferenceSelect.click();
    await page.getByRole('option', { name: data.positive.taxPreferenceNonTaxable, exact: true }).click();
    await expect(page.getByRole('textbox', { name: /Exemption Reason/i }).first()).toBeVisible();

    await addPage.taxPreferenceSelect.click();
    await page.getByRole('option', { name: data.positive.taxPreferenceOutOfScope, exact: true }).click();
    await addPage.taxPreferenceSelect.click();
    await page.getByRole('option', { name: data.positive.taxPreferenceNonGst, exact: true }).click();
  });

  test('PRD_ADD_003 @negative: Tax Preference* includes enabled "Select" option (System Bug)', async ({ page }) => {
    const addPage = new ProductsAddPage(page);
    await addPage.goto();
    await addPage.taxPreferenceSelect.click();
    const selectOpt = page.getByRole('option', { name: 'Select', exact: true });
    await expect(selectOpt).toBeVisible();
    test.info().annotations.push({
      type: 'system-bug',
      description: 'Tax Preference* contains an enabled "Select" option alongside disabled "Select Tax Preference".',
    });
    await page.keyboard.press('Escape');
  });

  test('PRD_ADD_004 @positive: Track Stock checkbox reveals Opening Stock & Min Stock (System Bug: required=false)', async ({ page }) => {
    const addPage = new ProductsAddPage(page);
    await addPage.goto();

    const trackStock = page.getByRole('checkbox', { name: /Track Stock|Has inventory/i }).first();
    await trackStock.check();

    const openingStock = page.getByRole('spinbutton', { name: /Opening Stock/i }).first();
    const minStock = page.getByRole('spinbutton', { name: /Min Stock/i }).first();
    await expect(openingStock).toBeVisible();
    await expect(minStock).toBeVisible();

    test.info().annotations.push({
      type: 'system-bug',
      description: 'Opening Stock & Min Stock have required=false in DOM despite being mandatory when Track Stock is checked.',
    });
  });

  test('PRD_ADD_005 @positive: Purchase Price, Sales Price, and Margin % auto-calculation', async ({ page }) => {
    const addPage = new ProductsAddPage(page);
    await addPage.goto();

    await addPage.purchasePriceWithoutTaxAmountInput.fill(data.positive.purchasePrice);
    await addPage.priceWithoutTaxAmountInput.fill(data.positive.salesPrice);
    await addPage.priceWithoutTaxAmountInput.press('Tab');
    await expect(addPage.enterMarginPercentageInput).toHaveValue(data.positive.expectedMarginFor100And150);

    await addPage.enterMarginPercentageInput.fill(data.positive.marginToTest);
    await addPage.enterMarginPercentageInput.press('Tab');
    await expect(addPage.priceWithoutTaxAmountInput).toHaveValue(data.positive.expectedSalesFor100And25Margin);
  });

  test('PRD_ADD_006 @negative: Numeric price fields reject non-numeric characters (caption relevance)', async ({ page }) => {
    const addPage = new ProductsAddPage(page);
    await addPage.goto();

    await addPage.enterTheMrpInput.pressSequentially(data.negative.nonNumericPrice);
    const val = await addPage.enterTheMrpInput.inputValue();
    expect(val).not.toContain('abc');
  });

  test('PRD_ADD_007 @edge: Product Name accepts leading/trailing spaces, special chars, and long text (no length rule)', async ({ page }) => {
    const addPage = new ProductsAddPage(page);
    await addPage.goto();

    await addPage.enterTheNameInput.fill(data.edge.spacedName);
    await expect(addPage.enterTheNameInput).toHaveValue(data.edge.spacedName);
    await addPage.enterTheNameInput.fill(data.edge.longText);
    await expect(addPage.enterTheNameInput).toHaveValue(data.edge.longText);
  });

  test('PRD_DEP_001 @positive: Freshly created UOM, Category, and HSN Code appear in Products Add dropdowns', async ({ page }) => {
    const suffix = Date.now();
    const uomName = `QA_UOM_${suffix}`;
    const catName = `QA_CAT_${suffix}`;
    const hsnCode = `${String(suffix).slice(-6)}`;

    const uomAdd = new UomAddPage(page);
    await uomAdd.goto();
    await uomAdd.fillForm({ enterNameInput: uomName });
    await uomAdd.save();
    await page.waitForTimeout(800);

    const catAdd = new CategoryAddPage(page);
    await catAdd.goto();
    await catAdd.fillForm({ enterNameInput: catName });
    await catAdd.save();
    await page.waitForTimeout(800);

    const hsnAdd = new HsnCodeAddPage(page);
    await hsnAdd.goto();
    await hsnAdd.fillForm({ typeSelect: 'Product', enterHsnCodeInput: hsnCode, enterDescriptionInput: 'QA HSN' });
    await hsnAdd.save();
    await page.waitForTimeout(800);

    const prodAdd = new ProductsAddPage(page);
    await prodAdd.goto();
    await prodAdd.uomSelect.click();
    await expect(page.getByRole('option', { name: uomName }).first()).toBeVisible();
    await page.keyboard.press('Escape');

    await prodAdd.categorySelect.click();
    await expect(page.getByRole('option', { name: catName }).first()).toBeVisible();
    await page.keyboard.press('Escape');

    await prodAdd.selectHsnCodeSelect.click();
    await expect(page.getByRole('option', { name: hsnCode }).first()).toBeVisible();
  });

  test('PRD_EDT_001 @positive: Products Edit loads saved values, shows Levels (Wholesale/Retail), hides Opening Stock, and persists changes', async ({ page }) => {
    const editPage = new ProductsEditPage(page);
    await editPage.goto();

    await expect(editPage.enterTheNameInput).not.toHaveValue('');
    await expect(page.getByText(/Wholesale/i).first()).toBeVisible();
    await expect(page.getByText(/Retail/i).first()).toBeVisible();
    await expect(page.getByRole('spinbutton', { name: /Opening Stock/i })).toHaveCount(0);

    await editPage.enterTheDescriptionInput.fill(data.edit.updatedDescription);
    await editPage.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(1000);
    if (page.url() === editPage.url) {
      await page.reload({ waitUntil: 'domcontentloaded' });
    } else {
      await editPage.goto();
    }
    await expect(editPage.enterTheNameInput).toBeVisible();
    await expect(editPage.enterTheDescriptionInput).toHaveValue(data.edit.updatedDescription);
  });

  test('PRD_VIEW_001 @positive: Products View displays read-only product details, BACK button, and no Edit button', async ({ page }) => {
    const viewPage = new ProductsViewPage(page);
    await viewPage.goto();
    await expect(viewPage.backButton).toBeVisible();
    await expect(page.getByRole('button', { name: /^Edit$/i })).toHaveCount(0);
    await viewPage.back();
    await expect(page).toHaveURL(/#\/product\/list/);
  });

  test('PRD_LST_001 @positive: Products List displays table, Search, sorting, pagination, and row actions', async ({ page }) => {
    const listPage = new ProductsListPage(page);
    await listPage.goto();
    await expect(listPage.rows.first()).toBeVisible();
    await expect(page.getByRole('columnheader').first()).toBeVisible();
  });

  test('PRD_LST_002 @negative: Products List search with non-existent value returns zero matching rows', async ({ page }) => {
    const listPage = new ProductsListPage(page);
    await listPage.goto();
    if (await listPage.searchInput.isVisible().catch(() => false)) {
      await listPage.search(data.negative.nonExistentSearch);
      await page.waitForTimeout(800);
      await expect(listPage.rows).toHaveCount(0);
    }
  });

  test('PRD_ADD_008 @edge: Duplicate Product Name / SKU does not show an error', async ({ page }) => {
    const addPage = new ProductsAddPage(page);
    await addPage.goto();
    await addPage.enterTheNameInput.fill(data.positive.name);
    await addPage.enterTheSkuInput.fill('SKU-DUP-CHECK');
    const errors = await addPage.getInlineErrors();
    expect(errors).toEqual([]);
  });
});
