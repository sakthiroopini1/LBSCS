const { expect } = require('@playwright/test');
const { fillMuiDateGroup } = require('../../utils/muiDateHelper');

class SalesPaymentReturnPage {
  /**
   * Page Object Model for Sales Payment Return (List, Add, View)
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.listUrl = 'https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/list/page/1';
    this.addUrl = 'https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/1/add';

    // List Toolbar
    this.listBreadcrumb = page.locator('p.bread-crumbs-header-txt').filter({ hasText: 'Sales Payment Return' });
    this.searchToggleBtn = page.getByRole('button', { name: 'Search' }).first();
    this.addNewBtn = page.getByRole('button', { name: '+ Add New' });
    this.columnsBtn = page.getByRole('button', { name: 'Columns' });

    // Filter Panel
    this.filterCustomerCombo = page.getByRole('combobox', { name: 'Customer Name' });
    this.filterAmountInput = page.getByRole('spinbutton', { name: 'Amount' });
    this.filterAccountsCombo = page.getByRole('combobox', { name: 'Select Accounts' });
    this.filterPaymentModeCombo = page.getByRole('combobox', { name: '-Select Payment Mode-' });
    this.filterResetBtn = page.getByRole('button', { name: 'Reset' });
    this.filterApplySearchBtn = page.getByRole('button', { name: 'Search' }).last();

    // Row Action Menu & Delete Dialog
    this.menuView = page.getByRole('menuitem', { name: 'View' });
    this.menuDelete = page.getByRole('menuitem', { name: 'Delete' });
    this.deleteDialog = page.getByRole('dialog');
    this.deleteYesBtn = this.deleteDialog.getByRole('button', { name: 'Yes' });
    this.deleteNoBtn = this.deleteDialog.getByRole('button', { name: 'No' });

    // Add / View Locators
    this.addHeading = page.getByRole('heading', { name: 'Sales Payment Return Add' });
    this.viewHeading = page.getByRole('heading', { name: 'Sales Payment Return View' });
    this.backBtn = page.getByRole('button', { name: 'BACK' });
    this.resetBtn = page.getByRole('button', { name: 'RESET' });
    this.saveBtn = page.getByRole('button', { name: 'SAVE' });

    this.advanceCombo = page
      .getByRole('heading', { name: 'Advance*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.balanceAmountInput = page.getByRole('spinbutton', { name: 'Balance Amount' });
    this.amountInput = page.getByRole('spinbutton', { name: 'Amount', exact: true });
    this.accountsCombo = page
      .getByRole('heading', { name: 'Accounts*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.paymentModeCombo = page
      .getByRole('heading', { name: 'Payment Mode*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.descriptionInput = page.getByRole('textbox', { name: 'Comments' });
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
    const options = listbox.locator('[role="option"]:not([aria-disabled="true"])');
    if (optionText) {
      await options
        .filter({ hasText: optionText instanceof RegExp ? optionText : new RegExp(optionText, 'i') })
        .first()
        .click();
    } else {
      await options.first().click();
    }
  }

  async fillRefundDate(dateObj) {
    const group = this.page
      .getByRole('heading', { name: /Refund Date/i })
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

  async deleteRow(rowLocatorOrText, confirm = true) {
    await this.openRowMenu(rowLocatorOrText);
    await this.menuDelete.click();
    await expect(this.deleteDialog).toBeVisible();
    if (confirm) {
      await this.deleteYesBtn.click();
      await expect(this.deleteDialog).toHaveCount(0);
    } else {
      await this.deleteNoBtn.click();
      await expect(this.deleteDialog).toHaveCount(0);
    }
  }

  getToastOrAlert() {
    return this.page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root').first();
  }
}

module.exports = { SalesPaymentReturnPage };
