/**
 * Page Object Model for Products View
 * URL: https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30
 */
class ProductsViewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    /** @readonly */ this.page = page;
    /** @readonly */ this.url = 'https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30';
    /** @readonly */ this.heading = page.getByRole('heading', { name: /Products View/i }).first();
    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    /** @readonly */ this.backButton = page.getByRole('button', { name: 'BACK' });
    /** @readonly */ this.generalInfoTab = page.getByRole('tab', { name: 'General Info' });
    /** @readonly */ this.pricingTab = page.getByRole('tab', { name: 'Pricing' });
    /** @readonly */ this.purchaseHistoryTab = page.getByRole('tab', { name: 'Purchase History' });
    /** @readonly */ this.salesHistoryTab = page.getByRole('tab', { name: 'Sales History' });
    /** @readonly */ this.inOutTab = page.getByRole('tab', { name: 'In / Out' });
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

  async back() {
    await this.page.getByRole('button', { name: /^(BACK|Back)$/i }).first().click();
  }
}

module.exports = { ProductsViewPage };
