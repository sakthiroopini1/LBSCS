/**
 * Page Object Model for Delivery Challan Edit
 * URL: https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/edit/7
 */
class DeliveryChallanEditPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    /** @readonly */ this.page = page;
    /** @readonly */ this.url = 'https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/edit/7';
    /** @readonly */ this.heading = page.getByRole('heading', { name: /Delivery Challan Edit/i }).first();
    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    /** @readonly */ this.backButton = page.getByRole('button', { name: 'BACK' });
    /** @readonly */ this.yearInput = page.getByRole('spinbutton', { name: 'Year' });
    /** @readonly */ this.monthInput = page.getByRole('spinbutton', { name: 'Month' });
    /** @readonly */ this.dayInput = page.getByRole('spinbutton', { name: 'Day' });
    /** @readonly */ this.chooseDateSelectedDateIsDec42026Button = page.getByRole('button', { name: /^Choose date/i });
    /** @readonly */ this.enterCommentsInput = page.getByRole('textbox', { name: 'Enter Comments' });
    /** @readonly */ this.productListSelect = page.getByRole('combobox', { name: 'Product list...' });
    /** @readonly */ this.qtyInput = page.getByRole('spinbutton', { name: 'Qty' });
    /** @readonly */ this.uomDetailsSelect = page.getByRole('combobox', { name: 'Uom Details...' });
    /** @readonly */ this.controlButton = this.tableCell(0, 4, 'input') /* UOM */;
    /** @readonly */ this.addMoreButton = page.getByRole('button', { name: '+ Add More' });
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

  tableCell(rowIndex, colIndex, kind = 'input') {
    const cell = this.page.locator('tbody tr').nth(rowIndex).locator('td').nth(colIndex);
    return kind === 'combobox' ? cell.getByRole('combobox').first() : cell.locator('input').last();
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

module.exports = { DeliveryChallanEditPage };
