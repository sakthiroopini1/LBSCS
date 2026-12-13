/**
 * Page Object Model for Goods Received Note View
 * URL: https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/view/3
 */
class GoodsReceivedNoteViewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/view/3';
    this.heading = page.getByRole('heading', { name: 'Goods Received Note View' }).first();
    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    this.backButton = page.getByRole('button', { name: 'BACK' });
    this.attachmentsButton = page.locator('div.MuiButtonBase-root.MuiChip-root');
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
}

module.exports = { GoodsReceivedNoteViewPage };
