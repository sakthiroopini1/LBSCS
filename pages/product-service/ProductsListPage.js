/**
 * Page Object Model for Products List
 * URL: https://lbscsv2react.accozen.co.in/v2/#/product/list/page/1
 */
class ProductsListPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    /** @readonly */ this.page = page;
    /** @readonly */ this.url = 'https://lbscsv2react.accozen.co.in/v2/#/product/list/page/1';
    /** @readonly */ this.heading = page.getByRole('heading', { name: /Products List/i }).first();
    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');
    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');
    /** @readonly */ this.searchButton = page.getByRole('button', { name: 'Search' });
    /** @readonly */ this.addNewButton = page.getByRole('button', { name: '+ Add New' });
    /** @readonly */ this.columnsButton = page.getByRole('button', { name: 'Columns' });
    /** @readonly */ this.csvButton = page.getByRole('button', { name: 'CSV' });
    /** @readonly */ this.goToPreviousPageButton = page.getByRole('button', { name: 'Go to previous page' });
    /** @readonly */ this.page1Button = page.getByRole('button', { name: 'page 1' });
    /** @readonly */ this.goToPage2Button = page.getByRole('button', { name: 'Go to page 2' });
    /** @readonly */ this.goToNextPageButton = page.getByRole('button', { name: 'Go to next page' });
    /** @readonly */ this.rows = page.locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton), tbody tr');
    /** @readonly */ this.searchInput = page.locator('main input[type="search"], main input[placeholder*="Search" i]').first();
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

  async search(text) {
    await this.searchInput.fill(String(text));
    await this.searchInput.press('Enter').catch(() => {});
  }

  async openRow(name) {
    await this.rows.filter({ hasText: name }).first().click();
  }

  async openRowAction(name, actionName) {
    const row = this.rows.filter({ hasText: name }).first();
    await row.locator('button').first().click();
    await this.page.getByRole('menuitem', { name: actionName }).first().click();
  }

  async back() {
    await this.page.getByRole('button', { name: /^(BACK|Back)$/i }).first().click();
  }
}

module.exports = { ProductsListPage };
