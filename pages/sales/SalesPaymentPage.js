const { expect } = require('@playwright/test');
const { fillMuiDateGroup } = require('../../utils/muiDateHelper');

class SalesPaymentPage {
  /**
   * Page Object Model for Sales Payment (List, Add, View)
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.listUrl = 'https://lbscsv2react.accozen.co.in/v2/#/advancepayment/list/page/1';
    this.addUrl = 'https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/add';

    // List Toolbar
    this.listBreadcrumb = page.locator('p.bread-crumbs-header-txt').filter({ hasText: 'Sales Payment' });
    this.searchToggleBtn = page.getByRole('button', { name: 'Search' }).first();
    this.addNewBtn = page.getByRole('button', { name: '+ Add New' });
    this.columnsBtn = page.getByRole('button', { name: 'Columns' });
    this.prevPageBtn = page.getByRole('button', { name: 'Go to previous page' });
    this.nextPageBtn = page.getByRole('button', { name: 'Go to next page' });
    this.page2Btn = page.getByRole('button', { name: 'Go to page 2' });

    // List Filter Panel
    this.filterCustomerCombo = page.getByRole('combobox', { name: 'Customer Name' });
    this.filterAdvanceCodeInput = page.getByRole('textbox', { name: 'Advance Code' });
    this.filterTotalAmountInput = page.getByRole('spinbutton', { name: 'Total Amount' });
    this.filterAccountsCombo = page.getByRole('combobox', { name: 'Select Accounts' });
    this.filterPaymentModeCombo = page.getByRole('combobox', { name: '-Select Payment Mode-' });
    this.filterCreatedByCombo = page.getByRole('combobox', { name: 'Created By' });
    this.filterResetBtn = page.getByRole('button', { name: 'Reset' });
    this.filterApplySearchBtn = page.getByRole('button', { name: 'Search' }).last();

    // Row Action Menu
    this.menuView = page.getByRole('menuitem', { name: 'View' });
    this.menuPrint = page.getByRole('menuitem', { name: 'Print' });

    // Add / View Locators
    this.addHeading = page.getByRole('heading', { name: 'Sales Payment Add' });
    this.viewHeading = page.getByRole('heading', { name: 'Sales Payment View' });
    this.backBtn = page.getByRole('button', { name: 'BACK' });
    this.resetBtn = page.getByRole('button', { name: 'RESET' });
    this.saveBtn = page.getByRole('button', { name: 'SAVE' });

    this.voucherCodeInput = page.getByRole('textbox', { name: 'Voucher Code' });
    this.accountsCombo = page
      .getByRole('heading', { name: 'Accounts*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.customerInput = page.locator('#autocomplete-customer_id');
    this.currencyCombo = page
      .getByRole('heading', { name: 'Currency*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.paymentModeCombo = page
      .getByRole('heading', { name: 'Payment Mode*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.amountInput = page.getByRole('spinbutton', { name: 'Amount' });
    this.commentsInput = page.getByRole('textbox', { name: 'Comments' });
    this.pendingSalesOrderHeading = page.getByRole('heading', { name: 'Pending Sales Order' });
  }

  async gotoList() {
    await this.page.goto(this.listUrl, { waitUntil: 'domcontentloaded' });
    await expect(this.addNewBtn).toBeVisible({ timeout: 15000 });
    await this.page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
  }

  async gotoAdd() {
    await this.page.goto(this.addUrl, { waitUntil: 'domcontentloaded' });
    await expect(this.addHeading).toBeVisible({ timeout: 15000 });
  }

  async openSearchPanel() {
    if (!(await this.filterResetBtn.isVisible().catch(() => false))) {
      await this.searchToggleBtn.click();
      await expect(this.filterResetBtn).toBeVisible();
    }
  }

  async selectAutocomplete(inputLocator, searchText, optionText) {
    await inputLocator.click();
    await inputLocator.fill(searchText);
    const listbox = this.page.getByRole('listbox');
    await expect(listbox).toBeVisible({ timeout: 10000 });
    if (optionText) {
      await listbox.getByRole('option', { name: new RegExp(optionText, 'i') }).first().click();
    } else {
      await listbox.getByRole('option').first().click();
    }
  }

  async selectMuiDropdown(comboLocator, optionText) {
    await comboLocator.click();
    const listbox = this.page.getByRole('listbox');
    await expect(listbox).toBeVisible({ timeout: 8000 });
    await listbox
      .locator('[role="option"]:not([aria-disabled="true"])')
      .filter({ hasText: optionText instanceof RegExp ? optionText : new RegExp(optionText, 'i') })
      .first()
      .click();
  }

  async fillPaymentDate(dateObj) {
    const group = this.page
      .getByRole('heading', { name: /Payment Date/i })
      .locator('xpath=following::*[@role="group"][1]');
    await fillMuiDateGroup(this.page, group, dateObj);
  }

  dataRows() {
    return this.page.locator('[role="row"]:not(.MuiDataGrid-rowSkeleton)').filter({ has: this.page.getByRole('button') });
  }

  rowByText(text) {
    return this.dataRows().filter({ hasText: String(text) }).first();
  }

  async openRowMenu(rowLocatorOrText) {
    const scroller = this.page.locator('.MuiDataGrid-virtualScroller').first();
    if (await scroller.count()) {
      await scroller.evaluate((el) => { el.scrollLeft = el.scrollWidth; }).catch(() => {});
    }
    const row = typeof rowLocatorOrText === 'string' ? this.rowByText(rowLocatorOrText) : rowLocatorOrText;
    await expect(row).toBeVisible({ timeout: 10000 });
    const btn = row.getByRole('button').last();
    await btn.scrollIntoViewIfNeeded().catch(() => {});
    await btn.click();
  }

  getToastOrAlert() {
    return this.page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root').first();
  }
}

module.exports = { SalesPaymentPage };
