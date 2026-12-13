/**
 * Page Object Model for Expense Add
 * URL: https://lbscsv2react.accozen.co.in/v2/#/expense/transexpense/1/add
 */
class ExpenseAddPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    /** @readonly */ this.page = page;
    /** @readonly */ this.url = 'https://lbscsv2react.accozen.co.in/v2/#/expense/transexpense/1/add';
    /** @readonly */ this.heading = page.getByRole('heading', { name: /Expense Add/i }).first();
    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    /** @readonly */ this.backButton = page.getByRole('button', { name: 'BACK' });
    /** @readonly */ this.paidThroughSelect = page.locator('main div[role="combobox"]').nth(0);
    /** @readonly */ this.paymentModeSelect = page.locator('main div[role="combobox"]').nth(1);
    /** @readonly */ this.costCenterSelect = page.locator('main div[role="combobox"]').nth(2);
    /** @readonly */ this.selectLedgerHeaderSelect = page.getByRole('combobox', { name: 'Select Ledger Header' });
    /** @readonly */ this.yearInput = page.getByRole('spinbutton', { name: 'Year' });
    /** @readonly */ this.monthInput = page.getByRole('spinbutton', { name: 'Month' });
    /** @readonly */ this.dayInput = page.getByRole('spinbutton', { name: 'Day' });
    /** @readonly */ this.chooseDateButton = page.getByRole('button', { name: /^Choose date/i });
    /** @readonly */ this.enterDescriptionInput = page.getByRole('textbox', { name: 'Enter Description' });
    /** @readonly */ this.selectCategorySelect = page.getByRole('combobox', { name: 'Select Category' });
    /** @readonly */ this.currencySelect = page.locator('main div[role="combobox"]').nth(3);
    /** @readonly */ this.enterAmountInput = page.getByRole('spinbutton', { name: 'Enter Amount' });
    /** @readonly */ this.chooseCustomerDetailSelect = page.getByRole('combobox', { name: 'Choose Customer Detail' });
    /** @readonly */ this.resetButton = page.getByRole('button', { name: 'RESET' });
    /** @readonly */ this.saveButton = page.getByRole('button', { name: 'SAVE' });
    /** @readonly */ this.saveAddNewButton = page.getByRole('button', { name: 'SAVE & ADD NEW' });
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

  async saveAndAddNew() {
    await this.page.getByRole('button', { name: /^SAVE & ADD NEW$/i }).first().click();
  }

  async reset() {
    await this.page.getByRole('button', { name: /^(RESET|Reset|CLEAR|Clear)$/i }).first().click();
  }

  async back() {
    await this.page.getByRole('button', { name: /^(BACK|Back)$/i }).first().click();
  }
}

module.exports = { ExpenseAddPage };
