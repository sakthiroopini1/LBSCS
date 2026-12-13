const { expect } = require('@playwright/test');
const { fillMuiDateGroup } = require('../../utils/muiDateHelper');

class CustomerSalesInvoiceReturnPage {
  /**
   * Page Object Model for Customer Sales Invoice Return (List, Add, Edit, View)
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.listUrl = 'https://lbscsv2react.accozen.co.in/v2/#/customersalesinvoicereturn/list/page/1';
    this.addUrl = 'https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/add';

    // List Toolbar
    this.listBreadcrumb = page
      .locator('p.bread-crumbs-header-txt')
      .filter({ hasText: 'Customer Sales Invoice Return' });
    this.searchToggleBtn = page.getByRole('button', { name: 'Search' }).first();
    this.addNewBtn = page.getByRole('button', { name: '+ Add New' });
    this.columnsBtn = page.getByRole('button', { name: 'Columns' });

    // List Search Filter Panel
    this.filterCustomerCombo = page.getByRole('combobox', { name: 'Customer Name' });
    this.filterResetBtn = page.getByRole('button', { name: 'Reset' });
    this.filterApplySearchBtn = page.getByRole('button', { name: 'Search' }).last();

    // Columns Tooltip
    this.columnsTooltip = page.getByRole('tooltip');
    this.columnsResetBtn = this.columnsTooltip.getByRole('button', { name: 'Reset' });

    // Row Action Menu & Delete Dialog
    this.menuView = page.getByRole('menuitem', { name: 'View' });
    this.menuEdit = page.getByRole('menuitem', { name: 'Edit' });
    this.menuDelete = page.getByRole('menuitem', { name: 'Delete' });
    this.deleteDialog = page.getByRole('dialog');
    this.deleteYesBtn = this.deleteDialog.getByRole('button', { name: 'Yes' });
    this.deleteNoBtn = this.deleteDialog.getByRole('button', { name: 'No' });

    // Add / Edit / View Headings & Buttons
    this.addHeading = page.getByRole('heading', { name: 'Customer Sales Invoice Return Add' });
    this.editHeading = page.getByRole('heading', { name: 'Customer Sales Invoice Return Edit' });
    this.viewHeading = page.getByRole('heading', { name: 'Customer Sales Invoice Return View' });
    this.backBtn = page.getByRole('button', { name: 'BACK' });
    this.resetBtn = page.getByRole('button', { name: 'RESET' });
    this.saveBtn = page.getByRole('button', { name: 'SAVE' });

    // Form Fields
    this.returnFromInput = page.getByRole('combobox', { name: 'Customer Details' });
    this.invoiceNoInput = page.getByRole('spinbutton', { name: 'Invoice No' });
    this.invoicePrefixCombo = page
      .getByRole('heading', { name: 'Invoice Prefix' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.addressInput = page.getByRole('textbox', { name: 'Contact Details' });
    this.expandAllBtn = page.getByRole('button', { name: /^(expand all|collapse all)$/i });
    this.addMoreBtn = page.getByRole('button', { name: '+ Add More' });
    this.notesInput = page.getByRole('textbox', { name: 'Thanks for your business.' });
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

  async fillDate(dateObj) {
    const group = this.page
      .getByRole('heading', { name: /^Date/i })
      .locator('xpath=following::*[@role="group"][1]');
    await fillMuiDateGroup(this.page, group, dateObj);
  }

  itemRows() {
    return this.page.locator('tbody tr').filter({ has: this.page.locator('#autocomplete-product_id') });
  }

  itemRow(index = 0) {
    return this.itemRows().nth(index);
  }

  async addItem(rowIndex = 0, { search, itemName, qty, price, discount } = {}) {
    const row = this.itemRow(rowIndex);
    const itemInput = row.locator('#autocomplete-product_id');
    await this.selectAutocomplete(itemInput, search, itemName);

    const unitInput = row.locator('#autocomplete-uom_id');
    await this.page.waitForTimeout(300);
    if ((await unitInput.inputValue()).trim() === '') {
      await unitInput.click();
      const unitList = this.page.getByRole('listbox');
      if (await unitList.isVisible({ timeout: 2500 }).catch(() => false)) {
        await unitList.getByRole('option').first().click();
      }
    }

    const inputs = row.locator('input:not(.MuiSelect-nativeInput)');
    // Columns: Name, Unit, Qty, Price, Discount
    if (qty !== undefined) {
      await inputs.nth(2).fill(String(qty));
    }
    if (price !== undefined) {
      await inputs.nth(3).fill(String(price));
    }
    if (discount !== undefined) {
      await inputs.nth(4).fill(String(discount));
    }
  }

  rowDeleteButton(rowIndex = 0) {
    return this.page.locator('table ~ div button').nth(rowIndex * 2 + 1);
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

  async openRowAction(rowLocatorOrText, actionName) {
    await this.openRowMenu(rowLocatorOrText);
    await this.page.getByRole('menuitem', { name: actionName, exact: true }).click();
  }

  async deleteRow(rowLocatorOrText, confirm = true) {
    await this.openRowAction(rowLocatorOrText, 'Delete');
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

module.exports = { CustomerSalesInvoiceReturnPage };
