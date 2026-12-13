/**
 * Page Object Model for Account Edit
 * URL: https://lbscsv2react.accozen.co.in/v2/#/bank-cash/account/1/edit/19
 */
class AccountEditPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    /** @readonly */ this.page = page;
    /** @readonly */ this.url = 'https://lbscsv2react.accozen.co.in/v2/#/bank-cash/account/1/edit/19';
    /** @readonly */ this.heading = page.getByRole('heading', { name: /Account Edit/i }).first();
    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    /** @readonly */ this.backButton = page.getByRole('button', { name: 'BACK' });
    /** @readonly */ this.enterNameInput = page.getByRole('textbox', { name: 'Enter Name' });
    /** @readonly */ this.currencySelect = page.locator('main div[role="combobox"]').nth(0);
    /** @readonly */ this.initialBalanceInput = page.getByRole('spinbutton', { name: 'Initial Balance' });
    /** @readonly */ this.enterAccountNumberInput = page.getByRole('spinbutton', { name: 'Enter Account Number' });
    /** @readonly */ this.enterContactPersonInput = page.getByRole('textbox', { name: 'Enter Contact Person' });
    /** @readonly */ this.enterPhoneInput = page.getByRole('spinbutton', { name: 'Enter Phone' });
    /** @readonly */ this.enterIntetnalBankingUrlInput = page.getByRole('textbox', { name: 'Enter Intetnal Banking Url' });
    /** @readonly */ this.selectAcodeSelect = page.getByRole('combobox', { name: 'Select Acode' });
    /** @readonly */ this.yearInput = page.getByRole('spinbutton', { name: 'Year' });
    /** @readonly */ this.monthInput = page.getByRole('spinbutton', { name: 'Month' });
    /** @readonly */ this.dayInput = page.getByRole('spinbutton', { name: 'Day' });
    /** @readonly */ this.chooseDateButton = page.getByRole('button', { name: /^Choose date/i });
    /** @readonly */ this.controlInput = page.locator('#text-field-parent_account_id');
    /** @readonly */ this.controlInput2 = page.locator('#text-field-parent_acode_id');
    /** @readonly */ this.controlInput3 = page.locator('#text-field-id');
    /** @readonly */ this.enterDescriptionInput = page.getByRole('textbox', { name: 'Enter Description' });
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

module.exports = { AccountEditPage };
