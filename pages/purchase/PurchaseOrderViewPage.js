/**
 * Page Object Model for Purchase Order View
 * URL: https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/4
 */
class PurchaseOrderViewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/4';
    this.heading = page.getByRole('heading', { name: 'Purchase Order View' }).first();
    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    this.backButton = page.getByRole('button', { name: 'BACK' });
    this.editButton = page.getByRole('button', { name: 'Edit' });
    this.printButton = page.getByRole('button', { name: 'Print' });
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

  async back() {
    await this.page.getByRole('button', { name: 'BACK', exact: true }).click();
  }

  async edit() {
    await this.editButton.click();
  }

  async print() {
    await this.printButton.click();
  }
}

module.exports = { PurchaseOrderViewPage };
