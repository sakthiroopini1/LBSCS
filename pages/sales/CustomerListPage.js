const { expect } = require('@playwright/test');
const { ROUTES } = require('../../test-data/sales/customerTestData');

class CustomerListPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'Customer', exact: true });
    this.breadcrumbText = page.getByText('Customer Result Based On Active: Active');
    this.searchToggleBtn = page.getByRole('button', { name: 'Search' }).first();
    this.addNewBtn = page.getByRole('button', { name: '+ Add New' });
    this.columnsBtn = page.getByRole('button', { name: 'Columns' });
    this.csvBtn = page.getByRole('button', { name: 'CSV' });
    this.rowsPerPageCombo = page.getByRole('combobox', { name: '50' });
    this.prevPageBtn = page.getByRole('button', { name: 'Go to previous page' });
    this.nextPageBtn = page.getByRole('button', { name: 'Go to next page' });

    this.filterCustomerName = page.getByRole('textbox', { name: 'Customer Name' });
    this.filterCompanyName = page.getByRole('textbox', { name: 'Company Name' });
    this.filterLevelCombo = page
      .locator('#filter-level, [role="combobox"]')
      .filter({ hasText: /^All$/ })
      .first();
    this.filterEmail = page.getByRole('textbox', { name: 'Email' });
    this.filterPhone = page.getByRole('textbox', { name: 'Phone' });
    this.filterStatusCombo = page.getByRole('combobox', { name: 'Active' });
    this.filterCityCombo = page.getByRole('combobox', { name: 'Select City' });
    this.filterAreaCombo = page.getByRole('combobox', { name: 'Select Area' });
    this.filterResetBtn = page.getByRole('button', { name: 'Reset' });
    this.filterApplySearchBtn = page.getByRole('button', { name: 'Search' }).last();

    this.columnsTooltip = page.getByRole('tooltip');
    this.columnsSearchInput = page.getByRole('searchbox', { name: 'Search' });
    this.showHideAllCheckbox = page.getByRole('checkbox', { name: 'Show/Hide All' });
    this.columnsResetBtn = this.columnsTooltip.getByRole('button', { name: 'Reset' });

    this.menuView = page.getByRole('menuitem', { name: 'View' });
    this.menuEdit = page.getByRole('menuitem', { name: 'Edit' });
    this.menuDelete = page.getByRole('menuitem', { name: 'Delete' });
    this.deleteDialog = page.getByRole('dialog');
    this.deleteYesBtn = this.deleteDialog.getByRole('button', { name: 'Yes' });
    this.deleteNoBtn = this.deleteDialog.getByRole('button', { name: 'No' });
  }

  async goto() {
    await this.page.goto(ROUTES.LIST, { waitUntil: 'domcontentloaded' });
    await expect(this.addNewBtn).toBeVisible();
  }

  async clickAddNew() {
    await this.addNewBtn.click();
    await this.page.waitForURL('**/customer/**/add');
  }

  async openSearchPanel() {
    if (!(await this.filterCustomerName.isVisible().catch(() => false))) {
      await this.searchToggleBtn.click();
      await expect(this.filterCustomerName).toBeVisible();
    }
  }

  async searchBy({ name, company, email, phone, level } = {}) {
    await this.openSearchPanel();
    if (name !== undefined) await this.filterCustomerName.fill(name);
    if (company !== undefined) await this.filterCompanyName.fill(company);
    if (email !== undefined) await this.filterEmail.fill(email);
    if (phone !== undefined) await this.filterPhone.fill(phone);
    if (level !== undefined) {
      await this.filterLevelCombo.click();
      await this.page.getByRole('option', { name: level, exact: true }).click();
    }
    await this.filterApplySearchBtn.click();
    await this.page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
  }

  rowByText(text) {
    return this.page
      .locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton)')
      .filter({ hasText: text })
      .first();
  }

  async openRowActionMenu(identifier) {
    const row = this.rowByText(identifier);
    await expect(row).toBeVisible();
    await row.getByRole('button').last().click();
  }

  async openEditFor(identifier) {
    await this.openRowActionMenu(identifier);
    await this.menuEdit.click();
    await this.page.waitForURL('**/customer/**/edit/**');
  }

  async openViewFor(identifier) {
    await this.openRowActionMenu(identifier);
    await this.menuView.click();
    await this.page.waitForURL('**/customer/**/view/**');
  }

  async deleteCustomer(identifier) {
    await this.openRowActionMenu(identifier);
    await this.menuDelete.click();
    await expect(this.deleteDialog).toBeVisible();
    await expect(this.deleteDialog).toContainText('Are you sure you want to delete this Customer ?');
    await this.deleteYesBtn.click();
  }

  async safeDeleteIfExists(identifier) {
    try {
      await this.goto();
      await this.searchBy({ name: identifier });
      const row = this.rowByText(identifier);
      if (await row.isVisible({ timeout: 2000 }).catch(() => false)) {
        await this.deleteCustomer(identifier);
      }
    } catch {
      // Best-effort cleanup
    }
  }
}

module.exports = { CustomerListPage };
