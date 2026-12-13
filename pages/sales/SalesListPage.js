const { expect } = require('@playwright/test');
const { fillMuiDateGroup } = require('../../utils/muiDateHelper');

class SalesListPage {
  /**
   * Shared List POM for Sales Estimate List (Screen 05) and Sales Order List (Screen 09)
   * @param {import('@playwright/test').Page} page
   * @param {'estimate' | 'order'} moduleType
   */
  constructor(page, moduleType = 'estimate') {
    this.page = page;
    this.moduleType = moduleType;
    this.url =
      moduleType === 'estimate'
        ? 'https://lbscsv2react.accozen.co.in/v2/#/salesestimate/list/page/1'
        : 'https://lbscsv2react.accozen.co.in/v2/#/salesorder/list/page/1';
    this.titleText = moduleType === 'estimate' ? 'Sales Estimate' : 'Sales Order';

    // Toolbar
    this.heading = page.locator('p.bread-crumbs-header-txt').filter({ hasText: this.titleText });
    this.searchToggleBtn = page.getByRole('button', { name: 'Search' }).first();
    this.addNewBtn = page.getByRole('button', { name: '+ Add New' });
    this.columnsBtn = page.getByRole('button', { name: 'Columns' });
    this.rowsPerPageCombo = page.getByText('Rows per page').locator('xpath=following::*[@role="combobox"][1]');
    this.prevPageBtn = page.getByRole('button', { name: 'Go to previous page' });
    this.nextPageBtn = page.getByRole('button', { name: 'Go to next page' });
    this.page1Btn = page.getByRole('button', { name: 'page 1' });

    // Filter Panel Shared & Module-Specific Controls
    this.filterIdInput = page.getByRole('textbox', { name: 'ID' });
    this.filterLeadsCombo = page.getByRole('combobox', { name: 'Leads' });
    this.filterOrderPrefixCombo = page.getByRole('combobox', { name: 'Order Prefix' });
    this.filterCustomerNameCombo = page.getByRole('combobox', { name: 'Customer Name' });
    this.filterCityCombo = page.getByRole('combobox', { name: 'City' });
    this.filterStatusCombo = page
      .locator('#filter-created_by_id')
      .locator('xpath=preceding::*[@role="combobox"][1]');
    this.filterUserCombo = page.getByRole('combobox', { name: 'User' });
    this.filterCreatedByCombo = page.getByRole('combobox', { name: 'Created By' });
    this.filterProductCombo = page.getByRole('combobox', { name: 'Product' });
    this.filterSalesPersonCombo = page.getByRole('combobox', { name: 'Sales Person' });
    this.filterCostCenterCombo = page
      .locator('#filter-sales_person_id')
      .locator('xpath=following::*[@role="combobox"][1]');
    this.filterAreaCombo = page.getByRole('combobox', { name: 'Area' });
    this.filterResetBtn = page.getByRole('button', { name: 'Reset' });
    this.filterApplySearchBtn = page.getByRole('button', { name: 'Search' }).last();

    // Customize Columns Tooltip
    this.columnsTooltip = page.getByRole('tooltip');
    this.columnsSearchInput = page.getByRole('searchbox', { name: 'Search' });
    this.showHideAllCheckbox = page.getByRole('checkbox', { name: 'Show/Hide All' });
    this.columnsResetBtn = this.columnsTooltip.getByRole('button', { name: 'Reset' });

    // Row Action Menu & Delete Confirmation Dialog
    this.menuView = page.getByRole('menuitem', { name: 'View' });
    this.menuEdit = page.getByRole('menuitem', { name: 'Edit' });
    this.menuDuplicate = page.getByRole('menuitem', { name: 'Duplicate' });
    this.menuDelete = page.getByRole('menuitem', { name: 'Delete' });
    this.deleteDialog = page.getByRole('dialog');
    this.deleteYesBtn = this.deleteDialog.getByRole('button', { name: 'Yes' });
    this.deleteNoBtn = this.deleteDialog.getByRole('button', { name: 'No' });
    this.noRowsOverlay = page.locator('.MuiDataGrid-overlay');
  }

  async goto() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    await expect(this.addNewBtn).toBeVisible();
    await this.page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
  }

  async openSearchPanel() {
    if (!(await this.filterResetBtn.isVisible().catch(() => false))) {
      await this.searchToggleBtn.click();
      await expect(this.filterResetBtn).toBeVisible();
    }
  }

  columnHeader(name) {
    const escaped = String(name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return this.page
      .getByRole('columnheader', { name: new RegExp(`^${escaped}(?:\\s|$)`, 'i') })
      .first();
  }

  dataRows() {
    return this.page.locator('[role="row"]:not(.MuiDataGrid-rowSkeleton)').filter({ has: this.page.getByRole('button') });
  }

  rowByText(text) {
    return this.page.locator('[role="row"]:not(.MuiDataGrid-rowSkeleton)').filter({ hasText: String(text) }).first();
  }

  rowById(id) {
    const escaped = String(id).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return this.dataRows().filter({
      has: this.page.locator('[role="gridcell"][aria-colindex="1"]', { hasText: new RegExp(`^${escaped}$`) }),
    }).first();
  }

  rowByStatus(statusText) {
    return this.dataRows().filter({ has: this.page.getByText(new RegExp(`^${statusText}$`, 'i')) }).first();
  }

  async getRowId(rowLocator) {
    const firstCell = rowLocator.locator('[role="gridcell"]').first();
    return (await firstCell.innerText()).trim();
  }

  filterDateGroup(groupName) {
    if (/Due Date/i.test(groupName)) {
      return this.filterStatusCombo.locator('xpath=preceding::*[@role="group"][1]');
    }
    return this.filterStatusCombo.locator('xpath=preceding::*[@role="group"][2]');
  }

  async fillFilterDate(groupName, { year, month, day }) {
    await fillMuiDateGroup(this.page, this.filterDateGroup(groupName), { year, month, day });
  }

  async selectFilterAutocomplete(comboLocator, searchText, optionText) {
    await comboLocator.click();
    await comboLocator.fill(searchText);
    const listbox = this.page.getByRole('listbox');
    await expect(listbox).toBeVisible({ timeout: 8000 });
    if (optionText) {
      await listbox.getByRole('option', { name: new RegExp(optionText, 'i') }).first().click();
    } else {
      await listbox.getByRole('option').first().click();
    }
  }

  async selectFilterDropdown(comboLocator, optionText) {
    await comboLocator.click();
    const listbox = this.page.getByRole('listbox');
    await expect(listbox).toBeVisible({ timeout: 5000 });
    await listbox.getByRole('option', { name: new RegExp(`^${optionText}$`, 'i') }).first().click();
  }

  async openRowMenu(identifier) {
    const scroller = this.page.locator('.MuiDataGrid-virtualScroller').first();
    if (await scroller.count()) {
      await scroller.evaluate((el) => { el.scrollLeft = el.scrollWidth; }).catch(() => {});
    }
    const idStr = String(identifier).trim();
    const row = /^\d+$/.test(idStr) ? this.rowById(idStr) : this.rowByText(identifier);
    await expect(row).toBeVisible();
    const actionBtn = row.getByRole('button').last();
    await actionBtn.scrollIntoViewIfNeeded().catch(() => {});
    await actionBtn.click();
  }

  async openView(identifier) {
    await this.openRowMenu(identifier);
    await this.menuView.click();
    await this.page.waitForURL('**/view/**');
  }

  async openEdit(identifier) {
    await this.openRowMenu(identifier);
    await this.menuEdit.click();
    await this.page.waitForURL('**/edit/**');
  }

  async openDuplicate(identifier) {
    await this.openRowMenu(identifier);
    await this.menuDuplicate.click();
    await this.page.waitForURL('**/duplicate/**');
  }

  async deleteRow(identifier, confirm = true) {
    await this.openRowMenu(identifier);
    await this.menuDelete.click();
    await expect(this.deleteDialog).toBeVisible();
    if (confirm) {
      const deleteRespPromise = this.page
        .waitForResponse((res) => res.url().includes('/delete/') && res.request().method() === 'DELETE', {
          timeout: 10000,
        })
        .catch(() => null);
      await this.deleteYesBtn.click();
      const deleteResp = await deleteRespPromise;
      await expect(this.deleteDialog).toHaveCount(0);
      return { status: deleteResp ? deleteResp.status() : null };
    } else {
      await this.deleteNoBtn.click();
      return { status: null };
    }
  }
}

module.exports = { SalesListPage };
