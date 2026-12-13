const { expect } = require('@playwright/test');
const { fillMuiDateGroup, readMuiDateParts } = require('../../utils/muiDateHelper');

class SalesInvoicePage {
  /**
   * Page Object Model for Sales Invoice (List, Add, Edit, View, Duplicate, Record Payment popup)
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.listUrl = 'https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/list/page/1';
    this.addUrl = 'https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add';

    // List Toolbar & Controls
    this.listBreadcrumb = page.locator('p.bread-crumbs-header-txt').filter({ hasText: 'Sales Invoice' });
    this.searchToggleBtn = page.getByRole('button', { name: 'Search' }).first();
    this.addNewBtn = page.getByRole('button', { name: '+ Add New' });
    this.columnsBtn = page.getByRole('button', { name: 'Columns' });
    this.prevPageBtn = page.getByRole('button', { name: 'Go to previous page' });
    this.nextPageBtn = page.getByRole('button', { name: 'Go to next page' });
    this.noRowsOverlay = page.locator('.MuiDataGrid-overlay');

    // List Search Filter Panel
    this.filterInvoiceNoInput = page.getByRole('textbox', { name: 'Invoice No' });
    this.filterCustomerCombo = page.getByRole('combobox', { name: 'Customer Name' });
    this.filterStatusCombo = page.getByRole('combobox', { name: 'Status' });
    this.filterDeliveryStatusCombo = page.getByRole('combobox', { name: 'Delivery Status' });
    this.filterCostCenterCombo = page.getByRole('combobox', { name: 'Cost Center' });
    this.filterResetBtn = page.getByRole('button', { name: 'Reset' });
    this.filterApplySearchBtn = page.getByRole('button', { name: 'Search' }).last();

    // Columns Tooltip Panel
    this.columnsTooltip = page.getByRole('tooltip');
    this.columnsSearchInput = page.getByRole('searchbox', { name: 'Search' });
    this.showHideAllCheckbox = page.getByRole('checkbox', { name: 'Show/Hide All' });
    this.columnsResetBtn = this.columnsTooltip.getByRole('button', { name: 'Reset' });

    // Row Action Menu & Delete Dialog
    this.menuView = page.getByRole('menuitem', { name: 'View' });
    this.menuEdit = page.getByRole('menuitem', { name: 'Edit' });
    this.menuDuplicate = page.getByRole('menuitem', { name: 'Duplicate' });
    this.menuDelete = page.getByRole('menuitem', { name: 'Delete' });
    this.deleteDialog = page.getByRole('dialog');
    this.deleteYesBtn = this.deleteDialog.getByRole('button', { name: 'Yes' });
    this.deleteNoBtn = this.deleteDialog.getByRole('button', { name: 'No' });

    // Add / Edit / Duplicate Headings & Action Buttons
    this.addHeading = page.getByRole('heading', { name: 'Sales Invoice Add' });
    this.editHeading = page.getByRole('heading', { name: 'Sales Invoice Edit' });
    this.backBtn = page.getByRole('button', { name: 'BACK' });
    this.resetBtn = page.getByRole('button', { name: 'RESET' });
    this.saveBtn = page.getByRole('button', { name: 'SAVE' });

    // Form Fields
    this.billToInput = page.locator('#autocomplete-customer_id');
    this.addNewCustomerLink = page.getByRole('link', { name: 'Add New Customer' });
    this.invoiceCodeInput = page.locator('#text-field-invoice_code');
    this.invoiceNoInput = page.getByRole('spinbutton', { name: 'Invoice No' });
    this.addressInput = page.getByRole('textbox', { name: 'Customer Details' });
    this.invoicePrefixCombo = page
      .getByRole('heading', { name: 'Invoice Prefix' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.taxNoInput = page.getByRole('textbox', { name: 'Tax No' });
    this.poNumberInput = page.locator('#text-field-po_number');
    this.paymentTermsCombo = page
      .getByRole('heading', { name: 'Payment Terms' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.insurancePctInput = page.locator('#text-field-insurance_percentage');
    this.insuranceChargeInput = page.locator('#text-field-insurance_charge');
    this.payeeInput = page.locator('#autocomplete-payee');
    this.consigneeInput = page.locator('#autocomplete-consignee');
    this.packingModeCombo = page
      .getByRole('heading', { name: 'Packing Mode' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.packingValueInput = page
      .getByRole('heading', { name: 'Packing Mode' })
      .locator('xpath=following::input[@type="number"][1]');
    this.packingChargeInput = page.locator('#text-field-packing_charge');
    this.salesPersonInput = page.locator('#autocomplete-sales_person_id');
    this.tagInput = page.locator('#autocomplete-tag_id');
    this.agentInput = page.locator('#autocomplete-agent_id');
    this.costCenterCombo = page
      .getByRole('heading', { name: 'Cost Center*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.isFlattedDiscountCheckbox = page.getByRole('checkbox', { name: 'Is Flatted Discount' });
    this.expandAllBtn = page.getByRole('button', { name: /^(expand all|collapse all)$/i });
    this.addMoreBtn = page.getByRole('button', { name: '+ Add More' });
    this.customerNotesInput = page.getByRole('textbox', { name: 'Thanks for your business.' });
    this.attachmentInput = page.locator('input[type="file"]');

    // View Screen Locators
    this.viewHeading = page.getByRole('heading', { name: 'Sales Invoice View' });
    this.viewEditBtn = page.getByRole('button', { name: 'Edit' });
    this.pdfPrintBtn = page.getByRole('button', { name: 'PDF/Print' });
    this.convertBtn = page.getByRole('button', { name: 'Convert' });
    this.downloadPackingSlipBtn = page.getByRole('button', { name: 'Download Packing Slip' });
    this.attachmentsTab = page.getByRole('tab', { name: 'Attachments' });
    this.makePaymentBtn = page.getByRole('button', { name: 'Make Payment' });
    this.removePaymentBtn = page.getByRole('button', { name: /Remove Payment/i }).or(page.getByText(/Remove Payment/i));

    // Record Payment Dialog Locators
    this.paymentDialog = page.getByRole('dialog').filter({ hasText: /Record Payment/i });
    this.paymentCloseIconBtn = this.paymentDialog.getByRole('button', { name: 'Close' });
    this.paymentCancelBtn = this.paymentDialog.getByRole('button', { name: 'CANCEL' });
    this.paymentSaveBtn = this.paymentDialog.getByRole('button', { name: 'SAVE AS PAID' });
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
    const changeDialog = this.page.getByRole('dialog').filter({ hasText: /Change Customer/i });
    if (await changeDialog.isVisible({ timeout: 500 }).catch(() => false)) {
      await changeDialog.getByRole('button', { name: 'OK', exact: true }).click();
      await expect(changeDialog).toBeHidden();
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

  dateSectionByHeading(headingRegex) {
    return this.page
      .getByRole('heading', { name: headingRegex })
      .locator('xpath=following::*[@role="group"][1]');
  }

  async fillDate(headingRegex, dateObj) {
    await fillMuiDateGroup(this.page, this.dateSectionByHeading(headingRegex), dateObj);
  }

  async getDate(headingRegex) {
    return readMuiDateParts(this.dateSectionByHeading(headingRegex));
  }

  itemRows() {
    return this.page.locator('tbody tr').filter({ has: this.page.locator('#autocomplete-product_id') });
  }

  itemRow(index = 0) {
    return this.itemRows().nth(index);
  }

  async addItem(rowIndex = 0, { search, itemName, price, qty, discount } = {}) {
    const row = this.itemRow(rowIndex);
    const itemInput = row.locator('#autocomplete-product_id');
    await this.selectAutocomplete(itemInput, search, itemName);

    // If duplicate-item dialog opens immediately, return without clicking unitInput behind the modal
    if (await this.page.getByRole('dialog').isVisible({ timeout: 400 }).catch(() => false)) {
      return;
    }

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
    if (price !== undefined) {
      await inputs.nth(2).fill(String(price));
    }
    if (qty !== undefined) {
      await inputs.nth(3).fill(String(qty));
    }
    if (discount !== undefined) {
      await inputs.nth(4).fill(String(discount));
    }
  }

  rowDeleteButton(rowIndex = 0) {
    return this.page.locator('table ~ div button').nth(rowIndex * 2 + 1);
  }

  roundOffInput() {
    return this.page.locator('input[type="number"]').last();
  }

  dataRows() {
    return this.page.locator('[role="row"]:not(.MuiDataGrid-rowSkeleton)').filter({ has: this.page.getByRole('button') });
  }

  rowByText(text) {
    return this.dataRows().filter({ hasText: String(text) }).first();
  }

  rowByInvoiceNo(invoiceNo) {
    const escaped = String(invoiceNo).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return this.dataRows()
      .filter({
        has: this.page.locator('[role="gridcell"][aria-colindex="2"]', {
          hasText: new RegExp(`^${escaped}$`),
        }),
      })
      .first();
  }

  async openRowMenu(rowLocatorOrText) {
    const scrollRight = async () => {
      const scroller = this.page.locator('.MuiDataGrid-virtualScroller').first();
      if (await scroller.count()) {
        await scroller.evaluate((el) => { el.scrollLeft = el.scrollWidth; }).catch(() => {});
      }
    };
    await scrollRight();
    const row = typeof rowLocatorOrText === 'string' ? this.rowByText(rowLocatorOrText) : rowLocatorOrText;
    await expect(row).toBeVisible({ timeout: 10000 });
    const btn = row.getByRole('button').last();
    await btn.scrollIntoViewIfNeeded().catch(() => {});
    await btn.click();
    const firstMenuItem = this.page.getByRole('menuitem').first();
    const opened = await firstMenuItem.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false);
    if (!opened) {
      await scrollRight();
      await btn.scrollIntoViewIfNeeded().catch(() => {});
      await btn.click();
      await expect(firstMenuItem).toBeVisible({ timeout: 5000 });
    }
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

  async openMakePayment() {
    await expect(this.makePaymentBtn).toBeVisible({ timeout: 10000 });
    await this.makePaymentBtn.click();
    await expect(this.paymentDialog).toBeVisible({ timeout: 10000 });
  }

  async fillRecordPayment({ amount, mode, account, currency, comments } = {}) {
    const dlg = this.paymentDialog;
    if (currency) {
      const currencyCombo = dlg.getByText(/Currency\s*\*/i).locator('xpath=following::*[@role="combobox"][1]');
      await this.selectMuiDropdown(currencyCombo, currency);
    }
    if (mode) {
      const modeCombo = dlg.getByText(/Payment Mode\s*\*/i).locator('xpath=following::*[@role="combobox"][1]');
      await this.selectMuiDropdown(modeCombo, mode);
    }
    if (account) {
      const accountCombo = dlg.getByText(/Accounts\s*\*/i).locator('xpath=following::*[@role="combobox"][1]');
      await this.selectMuiDropdown(accountCombo, account);
    }
    if (amount !== undefined) {
      const amountInput = dlg.getByRole('spinbutton', { name: 'Enter Payment Amount' });
      await amountInput.fill(String(amount));
    }
    if (comments !== undefined) {
      const commentsBox = dlg.getByRole('textbox', { name: 'Enter Comments' });
      await commentsBox.fill(String(comments));
    }
  }

  getToastOrAlert() {
    return this.page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root').first();
  }
}

module.exports = { SalesInvoicePage };
