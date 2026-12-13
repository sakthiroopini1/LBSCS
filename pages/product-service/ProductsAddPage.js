/**
 * Page Object Model for Products Add
 * URL: https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add
 */
class ProductsAddPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    /** @readonly */ this.page = page;
    /** @readonly */ this.url = 'https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add';
    /** @readonly */ this.heading = page.getByRole('heading', { name: /Products Add/i }).first();
    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    /** @readonly */ this.backButton = page.getByRole('button', { name: 'BACK' });
    /** @readonly */ this.enterTheNameInput = page.getByRole('textbox', { name: 'Enter the Name' });
    /** @readonly */ this.enterTheSkuInput = page.getByRole('textbox', { name: 'Enter the SKU' });
    /** @readonly */ this.uomSelect = page.locator('main div[role="combobox"]').nth(0);
    /** @readonly */ this.categorySelect = page.locator('main div[role="combobox"]').nth(1);
    /** @readonly */ this.taxPreferenceSelect = page.locator('main div[role="combobox"]').nth(2);
    /** @readonly */ this.taxSelect = page.locator('main div[role="combobox"]').nth(3);
    /** @readonly */ this.selectSupplierSelect = page.getByRole('combobox', { name: 'Select Supplier' });
    /** @readonly */ this.selectHsnCodeSelect = page.getByRole('combobox', { name: 'Select HSN Code' });
    /** @readonly */ this.enterTheMrpInput = page.getByRole('spinbutton', { name: 'Enter the MRP' });
    /** @readonly */ this.enterMarginPercentageInput = page.getByRole('spinbutton', { name: 'Enter Margin Percentage' });
    /** @readonly */ this.purchasePriceWithoutTaxAmountInput = page.getByRole('spinbutton', { name: 'Purchase Price(Without Tax Amount)' });
    /** @readonly */ this.priceWithoutTaxAmountInput = page.getByRole('spinbutton', { name: 'Price(Without Tax Amount)', exact: true });
    /** @readonly */ this.selectSalesAccountSelect = page.getByRole('combobox', { name: 'Select Sales Account' });
    /** @readonly */ this.selectPurchaseAccountSelect = page.getByRole('combobox', { name: 'Select Purchase Account' });
    /** @readonly */ this.enterTheDescriptionInput = page.getByRole('textbox', { name: 'Enter the Description' });
    /** @readonly */ this.resetButton = page.getByRole('button', { name: 'RESET' });
    /** @readonly */ this.saveButton = page.getByRole('button', { name: 'SAVE' });
  }

  async goto() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async getToastMessages() {
    return this.toastAlert.allInnerTexts().then((arr) => arr.map((s) => s.trim()).filter(Boolean)).catch(() => []);
  }

  async getInlineErrors() {
    return this.inlineErrorMessages.allInnerTexts().then((arr) => arr.map((s) => s.trim()).filter(Boolean)).catch(() => []);
  }

  async getFieldError(fieldLabel) {
    const fc = this.page.locator('.MuiFormControl-root').filter({ hasText: fieldLabel }).first();
    return fc.locator('.MuiFormHelperText-root.Mui-error').innerText().then((t) => t.trim()).catch(() => '');
  }

  /**
   * Fill form fields by key matching property name (e.g. { productNameInput: 'Item A' }).
   * @param {Record<string, any>} data
   */
  async fillForm(data) {
    for (const [key, value] of Object.entries(data || {})) {
      if (value === undefined || value === null || !this[key]) continue;
      const locator = this[key];
      const role = await locator.getAttribute('role').catch(() => '');
      const type = await locator.getAttribute('type').catch(() => '');
      if (role === 'combobox') {
        await locator.click();
        await this.page.getByRole('option', { name: String(value) }).first().click();
      } else if (type === 'checkbox' || type === 'radio') {
        if (value) await locator.check();
        else await locator.uncheck();
      } else if (type === 'file') {
        await locator.setInputFiles(value);
      } else {
        await locator.fill(String(value));
      }
    }
  }

  async save() {
    await this.page.getByRole('button', { name: /^(SAVE|Save|SUBMIT|Submit)$/i }).first().click();
  }

  async reset() {
    await this.page.getByRole('button', { name: /^(RESET|Reset|CLEAR|Clear)$/i }).first().click();
  }

  async back() {
    await this.page.getByRole('button', { name: /^(BACK|Back)$/i }).first().click();
  }
}

module.exports = { ProductsAddPage };
