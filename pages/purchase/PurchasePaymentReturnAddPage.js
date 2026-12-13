/**
 * Page Object Model for Purchase Payment Return Add
 * URL: https://lbscsv2react.accozen.co.in/v2/#/purchase/purchasepaymentreturn/1/add
 */
class PurchasePaymentReturnAddPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchasepaymentreturn/1/add';
    this.heading = page.getByRole('heading', { name: 'Purchase Payment Return Add' }).first();
    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    this.backButton = page.getByRole('button', { name: 'BACK' });
    this.advanceSelect = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Advance*', exact: true }) }).last().getByRole('combobox').first();
    this.refundDateYearInput = page.getByRole('group', { name: 'Refund Date *' }).getByRole('spinbutton', { name: 'Year' });
    this.refundDateMonthInput = page.getByRole('group', { name: 'Refund Date *' }).getByRole('spinbutton', { name: 'Month' });
    this.refundDateDayInput = page.getByRole('group', { name: 'Refund Date *' }).getByRole('spinbutton', { name: 'Day' });
    this.refundDatePickerButton = page.getByRole('group', { name: 'Refund Date *' }).getByRole('button', { name: /^Choose date/i });
    this.balanceAmountInput = page.getByRole('spinbutton', { name: 'Balance Amount', exact: true });
    this.amountInput = page.getByRole('spinbutton', { name: 'Amount', exact: true });
    this.accountsSelect = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Accounts*', exact: true }) }).last().getByRole('combobox').first();
    this.paymentModeSelect = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Payment Mode*', exact: true }) }).last().getByRole('combobox').first();
    this.commentsInput = page.getByRole('textbox', { name: 'Comments' });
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

module.exports = { PurchasePaymentReturnAddPage };
