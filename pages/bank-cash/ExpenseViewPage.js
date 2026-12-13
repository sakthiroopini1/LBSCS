/**
 * Page Object Model for Expense View
 * URL: https://lbscsv2react.accozen.co.in/v2/#/transexpense/1/view/451
 */
class ExpenseViewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    /** @readonly */ this.page = page;
    /** @readonly */ this.url = 'https://lbscsv2react.accozen.co.in/v2/#/transexpense/1/view/451';
    /** @readonly */ this.heading = page.getByRole('heading', { name: /Expense Details/i }).first();
    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    /** @readonly */ this.printButton = page.getByRole('button', { name: 'PRINT' });
    /** @readonly */ this.backButton = page.getByRole('button', { name: 'BACK' });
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
   * Read a displayed field value on this read-only view screen by its label text.
   * @param {string} label
   */
  async getDetailValue(label) {
    const text = await this.page.locator('main').innerText().catch(() => '');
    const lines = text.split('\n').map((s) => s.trim()).filter(Boolean);
    const idx = lines.findIndex((line) => line.toLowerCase() === String(label).toLowerCase());
    return idx >= 0 && idx + 1 < lines.length ? lines[idx + 1] : '';
  }

  async print() {
    await this.page.getByRole('button', { name: /^PRINT$/i }).first().click();
  }

  async back() {
    await this.page.getByRole('button', { name: /^(BACK|Back)$/i }).first().click();
  }
}

module.exports = { ExpenseViewPage };
