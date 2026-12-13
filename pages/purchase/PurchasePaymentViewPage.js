/**
 * Page Object Model for Purchase Payment View
 * URL: https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/1/view/133
 */
class PurchasePaymentViewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/1/view/133';
    this.heading = page.getByRole('heading', { name: 'Purchase Payment View' }).first();
    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    this.backButton = page.getByRole('button', { name: 'BACK' });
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

  async getDetailValue(label) {
    const labelEl = this.page.locator('main').getByText(label, { exact: true }).first();
    const container = labelEl.locator('..');
    const text = await container.innerText().catch(() => '');
    const lines = text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    return lines.length > 1 ? lines.slice(1).join(' ') : '';
  }

  async getAllDetails() {
    const labels = ['Date', 'Company Name', 'Customer Name', 'Account Name', 'Total Amount', 'Used Amount', 'Balance Amount', 'Payment Mode', 'Status', 'Prefix', 'Comments'];
    const details = {};
    for (const lbl of labels) details[lbl] = await this.getDetailValue(lbl);
    return details;
  }
}

module.exports = { PurchasePaymentViewPage };
