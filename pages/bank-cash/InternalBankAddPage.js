/**
 * Page Object Model for Internal Bank Add
 * URL: https://lbscsv2react.accozen.co.in/v2/#/expense/bank_transfer/1/add
 */
class InternalBankAddPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    /** @readonly */ this.page = page;
    /** @readonly */ this.url = 'https://lbscsv2react.accozen.co.in/v2/#/expense/bank_transfer/1/add';
    /** @readonly */ this.heading = page.getByRole('heading', { name: /Internal Bank Transfer Add/i }).first();
    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    /** @readonly */ this.backButton = page.getByRole('button', { name: 'BACK' });
    /** @readonly */ this.selectFromAccountSelect = page.getByRole('combobox', { name: 'Select From Account' });
    /** @readonly */ this.selectToAccountSelect = page.getByRole('combobox', { name: 'Select To Account' });
    /** @readonly */ this.paymentModeSelect = page.locator('main div[role="combobox"]').nth(0);
    /** @readonly */ this.yearInput = page.getByRole('spinbutton', { name: 'Year' });
    /** @readonly */ this.monthInput = page.getByRole('spinbutton', { name: 'Month' });
    /** @readonly */ this.dayInput = page.getByRole('spinbutton', { name: 'Day' });
    /** @readonly */ this.chooseDateButton = page.getByRole('button', { name: /^Choose date/i });
    /** @readonly */ this.costCenterSelect = page.locator('main div[role="combobox"]').nth(1);
    /** @readonly */ this.currencySelect = page.locator('main div[role="combobox"]').nth(2);
    /** @readonly */ this.fromAmountInput = page.getByRole('spinbutton', { name: 'From Amount' });
    /** @readonly */ this.descriptionInput = page.getByRole('textbox', { name: 'Description' });
    /** @readonly */ this.exchangeInput = page.getByRole('spinbutton', { name: 'Exchange' });
    /** @readonly */ this.currencySelect2 = page.locator('main div[role="combobox"]').nth(3);
    /** @readonly */ this.toAmountInput = page.getByRole('spinbutton', { name: 'To Amount' });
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
   * Fill form fields by key matching property name.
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

module.exports = { InternalBankAddPage };
