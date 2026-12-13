const { expect } = require('@playwright/test');
const { fillMuiDateGroup, readMuiDateParts } = require('../../utils/muiDateHelper');

class SalesFormPage {
  /**
   * Shared Add/Edit POM for Sales Estimate (Screens 06 & 07) and Sales Order (Screens 10 & 11)
   * @param {import('@playwright/test').Page} page
   * @param {'estimate' | 'order'} moduleType
   */
  constructor(page, moduleType = 'estimate') {
    this.page = page;
    this.moduleType = moduleType;

    this.addUrl =
      moduleType === 'estimate'
        ? 'https://lbscsv2react.accozen.co.in/v2/#/sales/salesestimate/1/add'
        : 'https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add';

    this.addHeading = page.getByRole('heading', {
      name: moduleType === 'estimate' ? 'Sales Estimate Add' : 'Sales Order Add',
    });
    this.editHeading = page.getByRole('heading', {
      name: moduleType === 'estimate' ? 'Sales Estimate Edit' : 'Sales Order Edit',
    });

    // Top Buttons
    this.customerListBtn = page.getByRole('button', { name: 'Customer List' });
    this.backBtn = page.getByRole('button', { name: 'BACK' });
    this.resetBtn = page.getByRole('button', { name: 'RESET' });
    this.saveBtn = page.getByRole('button', { name: 'SAVE' });

    // Bill To & Links
    this.billToInput =
      moduleType === 'estimate'
        ? page.locator('#autocomplete-contact_id')
        : page.locator('#autocomplete-customer_id');
    this.addNewLeadLink = page.getByText(/Add New Lead/i).first();
    this.addNewCustomerLink = page.getByText(/Add New Customer/i).first();

    // Order Code / Order No (Sales Order)
    this.orderCodeInput = page.locator('#text-field-sales_order_code');
    this.orderNoInput = page.locator('#text-field-sales_order_no');

    // Prefix, Address, Payment Terms, Cost Center, Status
    this.prefixCombo = page
      .getByRole('heading', {
        name: moduleType === 'estimate' ? 'Estimate Prefix' : 'Order Prefix',
      })
      .locator('xpath=following::*[@role="combobox"][1]');

    this.addressInput = page.locator('#text-field-customer_address');
    this.paymentTermsCombo = page
      .getByRole('heading', { name: 'Payment Terms' })
      .locator('xpath=following::*[@role="combobox"][1]');

    // Insurance & Packing
    this.insurancePctInput = page.locator('#text-field-insurance_percentage');
    this.insuranceChargeInput = page.locator('#text-field-insurance_charge');
    this.packingPctInput = page.locator('#text-field-packing_percentage');
    this.packingChargeInput = page.locator('#text-field-packing_charge');

    // Sales Order specific header fields
    this.taxNoInput = page.locator('#text-field-gst_no');
    this.payeeInput = page.locator('#autocomplete-payee');
    this.consigneeInput = page.locator('#autocomplete-consignee');
    this.poNumberInput = page.locator('#text-field-po_number');

    // Sales Person, Cost Center, Status, Flatted Discount
    this.salesPersonInput = page.locator('#autocomplete-sales_person_id');
    this.costCenterCombo = page
      .getByRole('heading', { name: 'Cost Center*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.statusCombo = page
      .getByRole('heading', { name: /^Status$/ })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.isFlattedDiscountCheckbox = page.getByRole('checkbox', {
      name: 'Is Flatted Discount',
    });
    this.flattedDiscountTypeCombo = this.isFlattedDiscountCheckbox.locator(
      'xpath=following::*[@role="combobox"][1]'
    );
    this.flattedDiscountValueInput = this.isFlattedDiscountCheckbox.locator(
      'xpath=following::input[@type="number"][1]'
    );

    // Item Grid Controls
    this.expandAllBtn = page.getByRole('button', { name: /^(expand all|collapse all)$/i });
    this.addMoreBtn = page.getByRole('button', { name: '+ Add More' });
    this.itemSearchInputs = page.locator('#autocomplete-item');
    this.unitInputs = page.locator('#autocomplete-id');
    this.expandRowButtons = page.getByRole('button', { name: 'expand row' });
    this.customerNotesInput = page.getByRole('textbox', {
      name: 'Thanks for your business.',
    });
  }

  async gotoAdd() {
    await this.page.goto(this.addUrl, { waitUntil: 'domcontentloaded' });
    await expect(this.addHeading).toBeVisible();
  }

  dateSectionByHeading(headingRegex) {
    return this.page
      .getByRole('heading', { name: headingRegex })
      .locator('xpath=following::*[@role="group"][1]');
  }

  async fillDateParts(headingRegex, { year, month, day }) {
    await fillMuiDateGroup(this.page, this.dateSectionByHeading(headingRegex), { year, month, day });
  }

  async getDateParts(headingRegex) {
    return readMuiDateParts(this.dateSectionByHeading(headingRegex));
  }

  async selectAutocomplete(inputLocator, searchText, optionText) {
    await inputLocator.click();
    await inputLocator.fill(searchText);
    const listbox = this.page.getByRole('listbox');
    await expect(listbox).toBeVisible({ timeout: 8000 });
    if (optionText) {
      await listbox.getByRole('option', { name: optionText }).first().click();
    } else {
      await listbox.getByRole('option').first().click();
    }
    const changeCustomerDialog = this.page.getByRole('dialog').filter({ hasText: /Change Customer/i });
    const appeared = await changeCustomerDialog.waitFor({ state: 'visible', timeout: 600 }).then(() => true).catch(() => false);
    if (appeared) {
      await changeCustomerDialog.getByRole('button', { name: 'OK', exact: true }).click();
      await expect(changeCustomerDialog).toBeHidden();
    }
  }

  async selectMuiDropdown(comboLocator, optionText) {
    await comboLocator.click();
    const listbox = this.page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    await listbox
      .locator('[role="option"]:not([aria-disabled="true"])')
      .filter({ hasText: optionText })
      .first()
      .click();
  }

  itemRows() {
    return this.page.locator('tbody tr').filter({ has: this.page.locator('#autocomplete-item') });
  }

  async getItemRowCount() {
    return this.itemRows().count();
  }

  itemRow(index = 0) {
    return this.itemRows().nth(index);
  }

  async expandRow(rowIndex = 0) {
    await this.itemRow(rowIndex).getByRole('button', { name: /expand row/i }).click();
  }

  async getRowComputedCells(rowIndex = 0) {
    const row = this.itemRow(rowIndex);
    const textInputs = row.locator('input:not(.MuiSelect-nativeInput)');
    const count = await textInputs.count();
    return {
      discAmount: count > 5 ? (await textInputs.nth(5).inputValue().catch(() => '')) : '',
      rowTotal: (await row.locator('td').last().innerText().catch(() => '')).trim(),
    };
  }

  async getSummaryValue(labelRegex) {
    const label = this.page.locator('table').locator('xpath=following::*').getByText(labelRegex).first();
    await expect(label).toBeVisible();
    return (await label.locator('xpath=..').innerText()).trim();
  }

  async getGreenGrandTotal() {
    return this.getSummaryValue(/Grand\s*Total/i);
  }

  async getTotalQuantity() {
    return this.getSummaryValue(/Total\s*Quantity/i);
  }

  async addItemLine(rowIndex, { search, itemName, price, qty, discount }) {
    const row = this.itemRow(rowIndex);
    const itemInput = row.locator('#autocomplete-item');
    await this.selectAutocomplete(itemInput, search, itemName);

    const unitInput = row.locator('#autocomplete-id');
    await this.page.waitForTimeout(300);
    if ((await unitInput.inputValue()).trim() === '') {
      await unitInput.click();
      const unitList = this.page.getByRole('listbox');
      if (await unitList.isVisible({ timeout: 3000 }).catch(() => false)) {
        await unitList.getByRole('option').first().click();
      }
    }

    const textInputs = row.locator('input:not(.MuiSelect-nativeInput)');
    // Columns after item & unit: PRICE, QTY, DISCOUNT
    if (price !== undefined) {
      const priceBox = textInputs.nth(2);
      await priceBox.fill(String(price));
    }
    if (qty !== undefined) {
      const qtyBox = textInputs.nth(3);
      await qtyBox.fill(String(qty));
    }
    if (discount !== undefined) {
      const discBox = textInputs.nth(4);
      await discBox.fill(String(discount));
    }
  }

  roundOffInput() {
    return this.page.locator('input[type="number"]').last();
  }

  rowAddButton(rowIndex = 0) {
    return this.page.locator('table ~ div button').nth(rowIndex * 2);
  }

  rowDeleteButton(rowIndex = 0) {
    return this.page.locator('table ~ div button').nth(rowIndex * 2 + 1);
  }

  async removeRow(rowIndex = 0) {
    await this.rowDeleteButton(rowIndex).click();
  }

  getRowInput(rowIndex = 0, fieldIndex = 2) {
    return this.itemRow(rowIndex).locator('input:not(.MuiSelect-nativeInput)').nth(fieldIndex);
  }

  rowDiscountTypeCombo(rowIndex = 0) {
    return this.itemRow(rowIndex).locator('[role="combobox"]').last();
  }

  expandedRowCustomInputs(rowIndex = 0) {
    return this.itemRow(rowIndex).locator('xpath=following-sibling::tr[1]').locator('input:not(.MuiSelect-nativeInput)');
  }

  getToastOrAlert() {
    return this.page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root').first();
  }
}

module.exports = { SalesFormPage };
