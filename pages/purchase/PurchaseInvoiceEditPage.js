/**
 * Page Object Model for Purchase Invoice Edit
 * URL: https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7
 */
class PurchaseInvoiceEditPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7';
    this.heading = page.getByRole('heading', { name: 'Purchase Invoice Edit' }).first();
    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    this.backButton = page.getByRole('button', { name: 'BACK' });
    this.vendorDetailsSelect = page.getByRole('combobox', { name: 'Vendor Details...' });
    this.addNewCustomerLink = page.getByRole('link', { name: 'Add New Customer' });
    this.purchaseIdInput = page.locator('#text-field-purchase_no');
    this.invoicePrefixSelect = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Invoice Prefix', exact: true }) }).last().getByRole('combobox').first();
    this.contactDetailsInput = page.getByRole('textbox', { name: 'Contact Details...' });
    this.invoiceNoInput = page.getByRole('textbox', { name: 'Invoice No' });
    this.invoiceDateYearInput = page.getByRole('group', { name: 'Invoice Date *' }).getByRole('spinbutton', { name: 'Year' });
    this.invoiceDateMonthInput = page.getByRole('group', { name: 'Invoice Date *' }).getByRole('spinbutton', { name: 'Month' });
    this.invoiceDateDayInput = page.getByRole('group', { name: 'Invoice Date *' }).getByRole('spinbutton', { name: 'Day' });
    this.invoiceDatePickerButton = page.getByRole('group', { name: 'Invoice Date *' }).getByRole('button', { name: /^Choose date/i });
    this.paymentTermsSelect = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Payment Terms', exact: true }) }).last().getByRole('combobox').first();
    this.taxNoInput = page.getByRole('textbox', { name: 'Tax No' });
    this.costCenterSelect = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Cost Center*', exact: true }) }).last().getByRole('combobox').first();
    this.tcsSelect = page.locator('div').filter({ has: page.getByRole('heading', { name: 'TCS', exact: true }) }).last().getByRole('combobox').first();
    this.isFlattedDiscountCheckbox = page.getByRole('checkbox', { name: 'Is Flatted Discount' });
    this.expandAllButton = page.getByRole('button', { name: 'expand all' });
    this.expandRowButton = page.getByRole('button', { name: 'expand row' });
    this.searchItemSelect = page.getByRole('combobox', { name: 'Search item...' });
    this.infoButton = page.getByRole('button', { name: 'Info' });
    this.unitSelect = page.getByRole('combobox', { name: 'Unit' });
    this.itemQtyInput = this.itemCell(0, 4, 'input') /* QTY */;
    this.itemPriceInput = this.itemCell(0, 5, 'input') /* PRICE */;
    this.itemDiscountSelect = this.itemCell(0, 6, 'combobox') /* DISCOUNT */;
    this.itemDiscountInput = this.itemCell(0, 6, 'input') /* DISCOUNT */;
    this.addMoreButton = page.getByRole('button', { name: '+ Add More' });
    this.resetButton = page.getByRole('button', { name: 'RESET' });
    this.saveButton = page.getByRole('button', { name: 'SAVE' });
    this.roundOffInput = page.locator('main input[type="number"]:not([disabled])').last();
  }

  async goto() {
    if (this.page.url() === this.url) {
      await this.page.reload({ waitUntil: 'domcontentloaded' });
    } else {
      await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    }
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async getToastMessages() {
    return this.toastAlert.allInnerTexts().then((arr) => arr.map((s) => s.trim()).filter(Boolean)).catch(() => []);
  }

  async getInlineErrors() {
    return this.inlineErrorMessages.allInnerTexts().then((arr) => arr.map((s) => s.trim()).filter(Boolean)).catch(() => []);
  }

  /**
   * Locates an unlabelled input or combobox inside the item table by row and column index.
   * @param {number} rowIndex
   * @param {number} colIndex
   * @param {'input' | 'combobox'} [kind='input']
   */
  itemCell(rowIndex, colIndex, kind = 'input') {
    const cell = this.page.locator('tbody tr').nth(rowIndex).locator('td').nth(colIndex);
    return kind === 'combobox' ? cell.getByRole('combobox').first() : cell.locator('input').last();
  }

  async getItemCellByHeader(rowIndex, columnHeader, kind = 'input') {
    const headers = await this.page.getByRole('columnheader').allInnerTexts();
    const colIdx = headers.findIndex((h) => h.trim().toUpperCase() === columnHeader.trim().toUpperCase());
    if (colIdx < 0) throw new Error(`Column "${columnHeader}" not found`);
    const cell = this.page.locator('tbody tr').nth(rowIndex).locator('td').nth(colIdx);
    return kind === 'combobox' ? cell.getByRole('combobox').first() : cell.locator('input').last();
  }

  async selectAutocomplete(inputLocator, searchText, optionText) {
    await inputLocator.click();
    await inputLocator.fill(searchText);
    const listbox = this.page.getByRole('listbox').first();
    await listbox.waitFor({ state: 'visible', timeout: 10000 });
    if (optionText) {
      await listbox.getByRole('option', { name: new RegExp(optionText, 'i') }).first().click();
    } else {
      await listbox.getByRole('option').first().click();
    }
    const dlg = this.page.getByRole('dialog').first();
    if (await dlg.isVisible({ timeout: 500 }).catch(() => false)) {
      const okBtn = dlg.getByRole('button', { name: /^OK$/i }).first();
      if (await okBtn.isVisible().catch(() => false)) await okBtn.click();
    }
  }

  async selectDropdown(comboLocator, optionText) {
    await comboLocator.click();
    const listbox = this.page.getByRole('listbox').first();
    await listbox.waitFor({ state: 'visible', timeout: 8000 });
    await listbox.locator('[role="option"]:not([aria-disabled="true"])').filter({ hasText: new RegExp(optionText, 'i') }).first().click();
  }

  /**
   * Fills form fields provided in data keyed by property name.
   * @param {Record<string, string | boolean>} data
   */
  async fillForm(data = {}) {
    for (const [key, value] of Object.entries(data)) {
      const loc = this[key];
      if (!loc) continue;
      if (typeof value === 'boolean') {
        const checked = await loc.isChecked().catch(() => false);
        if (checked !== value) await loc.click();
      } else if (key.endsWith('Select')) {
        const tag = await loc.evaluate((el) => el.tagName.toLowerCase()).catch(() => 'div');
        if (tag === 'input') {
          await this.selectAutocomplete(loc, String(value), String(value));
        } else {
          await this.selectDropdown(loc, String(value));
        }
      } else {
        await loc.fill(String(value));
      }
    }
  }

  async save() {
    await this.page.getByRole('button', { name: 'SAVE', exact: true }).click();
  }

  async reset() {
    await this.page.getByRole('button', { name: 'RESET', exact: true }).click();
  }

  async back() {
    await this.page.getByRole('button', { name: 'BACK', exact: true }).click();
  }
}

module.exports = { PurchaseInvoiceEditPage };
