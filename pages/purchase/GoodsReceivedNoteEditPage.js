/**
 * Page Object Model for Goods Received Note Edit
 * URL: https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/edit/3
 */
class GoodsReceivedNoteEditPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/edit/3';
    this.heading = page.getByRole('heading', { name: 'Goods Received Note Edit' }).first();
    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    this.backButton = page.getByRole('button', { name: 'BACK' });
    this.supplierDetailsSelect = page.getByRole('combobox', { name: 'Supplier Details...' });
    this.dateYearInput = page.getByRole('group', { name: 'Date *' }).getByRole('spinbutton', { name: 'Year' });
    this.dateMonthInput = page.getByRole('group', { name: 'Date *' }).getByRole('spinbutton', { name: 'Month' });
    this.dateDayInput = page.getByRole('group', { name: 'Date *' }).getByRole('spinbutton', { name: 'Day' });
    this.datePickerButton = page.getByRole('group', { name: 'Date *' }).getByRole('button', { name: /^Choose date/i });
    this.costCenterSelect = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Cost Center*', exact: true }) }).last().getByRole('combobox').first();
    this.attachmentsFileInput = page.locator('input[type="file"]');
    this.attachmentsButton = page.locator('button.MuiButtonBase-root.MuiIconButton-root');
    this.productListSelect = page.getByRole('combobox', { name: 'Product list...' });
    this.uomDetailsSelect = page.getByRole('combobox', { name: 'UOM Details...' });
    this.sizeInput = page.getByRole('spinbutton', { name: 'Size', exact: true });
    this.quantityInput = page.getByRole('spinbutton', { name: 'Quantity', exact: true });
    this.commentsInput = page.getByRole('textbox', { name: 'Comments' });
    this.addMoreButton = page.getByRole('button', { name: 'Add More' });
    this.resetButton = page.getByRole('button', { name: 'RESET' });
    this.saveButton = page.getByRole('button', { name: 'SAVE' });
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

module.exports = { GoodsReceivedNoteEditPage };
