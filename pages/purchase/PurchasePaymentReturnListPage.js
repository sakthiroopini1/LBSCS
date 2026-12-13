/**
 * Page Object Model for Purchase Payment Return List
 * URL: https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/list/page/1
 */
class PurchasePaymentReturnListPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/list/page/1';
    this.heading = page.getByRole('heading', { name: 'Purchase Payment Return List' }).first();
    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.addNewButton = page.getByRole('button', { name: '+ Add New' });
    this.columnsButton = page.getByRole('button', { name: 'Columns' });
    this.rows = page.locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton), tbody tr');
    this.columnsTooltip = page.getByRole('tooltip');
    this.menuView = page.getByRole('menuitem', { name: 'View' });
    this.menuEdit = page.getByRole('menuitem', { name: 'Edit' });
    this.menuDelete = page.getByRole('menuitem', { name: 'Delete' });
    this.confirmDialog = page.getByRole('dialog');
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

  async openSearchPanel() {
    await this.page.getByRole('button', { name: 'Search' }).first().click();
  }

  async search(text) {
    await this.openSearchPanel();
    const filterInput = this.page.locator('#filter-popover input:not([type="hidden"])').first();
    if (await filterInput.isVisible({ timeout: 1500 }).catch(() => false)) {
      await filterInput.fill(String(text));
    }
    await this.page.getByRole('button', { name: 'Search' }).last().click();
  }

  async resetSearch() {
    const resetBtn = this.page.getByRole('button', { name: 'Reset' }).first();
    if (await resetBtn.isVisible().catch(() => false)) await resetBtn.click();
  }

  async openColumnsPanel() {
    await this.page.getByRole('button', { name: 'Columns' }).click();
  }

  async openRowActionMenu(rowIndex = 0) {
    const row = this.rows.nth(rowIndex);
    await row.getByRole('button').last().click();
  }

  async openRow(name, action = 'View') {
    const row = name ? this.rows.filter({ hasText: name }).first() : this.rows.first();
    await row.getByRole('button').last().click();
    await this.page.getByRole('menuitem', { name: action, exact: true }).click();
  }
}

module.exports = { PurchasePaymentReturnListPage };
