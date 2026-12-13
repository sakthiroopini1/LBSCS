/**
 * Page Object Model for Purchase Invoice View
 * URL: https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7
 */
class PurchaseInvoiceViewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7';
    this.heading = page.getByRole('heading', { name: 'Purchase Invoice View' }).first();
    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    this.backButton = page.getByRole('button', { name: 'BACK' });
    this.printButton = page.getByRole('button', { name: 'Print' });
    this.purchaseReturnButton = page.getByRole('button', { name: 'Purchase Return' });
    this.makePaymentButton = page.getByRole('button', { name: 'Make Payment' });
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

  async print() {
    await this.printButton.click();
  }

  async purchaseReturn() {
    await this.purchaseReturnButton.click();
  }

  async makePayment() {
    await this.makePaymentButton.click();
  }
}

module.exports = { PurchaseInvoiceViewPage };
