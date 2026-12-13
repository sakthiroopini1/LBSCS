const { expect } = require('@playwright/test');
const { ROUTES } = require('../../test-data/sales/customerTestData');

class CustomerFormPage {
  constructor(page) {
    this.page = page;

    this.addHeading = page.getByRole('heading', { name: 'Customer Add' });
    this.editHeading = page.getByRole('heading', { name: 'Customer Edit' });
    this.backBtn = page.getByRole('button', { name: 'BACK' });
    this.resetBtn = page.getByRole('button', { name: 'RESET' });
    this.saveBtn = page.getByRole('button', { name: 'SAVE' });

    this.customerCodeInput = page.locator('#text-field-customer_code');
    this.customerNoInput = page.locator('#text-field-customer_no');
    this.nameInput = page.locator('#text-field-fname');
    this.nameHintText = page.getByText('*Customer name should be 3 letters');
    this.companyNameInput = page.locator('#text-field-company');
    this.countryCodeCombo = page.getByRole('combobox', { name: '+91' }).first();
    this.phoneInput = page.getByRole('textbox', { name: 'Enter the Mobile No' });
    this.emailInput = page.locator('#text-field-email');

    this.basicDetailsTab = page.locator('#tab-0');
    this.additionalInfoTab = page.locator('#tab-1');
    this.addressDetailsTab = page.locator('#tab-2');
    this.documentsTab = page.locator('#tab-3');

    this.customerPrefixCombo = page
      .getByRole('heading', { name: 'Customer Prefix' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.dobSection = page
      .getByRole('heading', { name: 'DOB' })
      .locator('xpath=following::div[1]');
    this.dobYearSpin = this.dobSection.getByRole('spinbutton', { name: 'Year' });
    this.dobMonthSpin = this.dobSection.getByRole('spinbutton', { name: 'Month' });
    this.dobDaySpin = this.dobSection.getByRole('spinbutton', { name: 'Day' });
    this.dobCalendarBtn = this.dobSection.getByRole('button', { name: /Choose date/ });

    this.gstTreatmentCombo = page
      .getByRole('heading', { name: 'GST Treatment*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.fssaiInput = page.locator('#text-field-fssai_number');
    this.gstNoInput = page.locator('#text-field-gst_no');
    this.openingBalanceInput = page.locator('#text-field-opening_balance');

    this.asOfDateSection = page
      .getByRole('heading', { name: 'As of Date' })
      .locator('xpath=following::div[1]');
    this.asOfYearSpin = this.asOfDateSection.getByRole('spinbutton', { name: 'Year' });
    this.asOfMonthSpin = this.asOfDateSection.getByRole('spinbutton', { name: 'Month' });
    this.asOfDaySpin = this.asOfDateSection.getByRole('spinbutton', { name: 'Day' });
    this.asOfCalendarBtn = this.asOfDateSection.getByRole('button', { name: /Choose date/ });

    this.overrideDuesCheckbox = page.getByRole('checkbox', { name: 'Override Dues' });
    this.taxableCheckbox = page.getByRole('checkbox', { name: 'Taxable' });
    this.taxExemptionCheckbox = page.getByRole('checkbox', { name: 'Tax Excemption' });
    this.exemptionReasonInput = page.locator('#text-field-tax_exempt_reason');

    this.acodeInput = page.locator('#autocomplete-acode');
    this.whatsappInput = page.getByRole('textbox', { name: 'Enter Whatsapp No' });
    this.levelCombo = page
      .getByRole('heading', { name: 'Level*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.creditLimitCombo = page
      .getByRole('heading', { name: 'Credit Limit' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.creditLimitAmountInput = page
      .locator('input[id*="credit_limit"], input[placeholder*="Credit Limit"]')
      .first();
    this.currencyCombo = page
      .getByRole('heading', { name: 'Currency*' })
      .locator('xpath=following::*[@role="combobox"][1]');

    this.sameAsBillingCheckbox = page.getByRole('checkbox', {
      name: 'Is Shipping Address Same As Billing Address',
    });
    this.billingAddressInput = page.locator('#text-field-billing_address');
    this.shippingAddressInput = page.locator('#text-field-shopping_address');

    this.billingCountryCombo = page
      .getByRole('heading', { name: 'Billing Country*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.billingStateCombo = page
      .getByRole('heading', { name: 'Billing State*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.billingCityCombo = page
      .getByRole('heading', { name: 'Billing City*' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.billingAreaCombo = page
      .getByRole('heading', { name: 'Billing Area' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.billingPostCodeInput = page.locator('#text-field-billing_pincode');

    this.salesCheckbox = page
      .getByText('Sales', { exact: true })
      .locator('..')
      .locator('input[type="checkbox"]');
    this.purchaseCheckbox = page
      .getByText('Purchase', { exact: true })
      .locator('..')
      .locator('input[type="checkbox"]');

    this.shippingCountryCombo = page
      .getByRole('heading', { name: 'Shipping Country' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.shippingStateCombo = page
      .getByRole('heading', { name: 'Shipping State' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.shippingCityCombo = page
      .getByRole('heading', { name: 'Shipping City' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.shippingAreaCombo = page
      .getByRole('heading', { name: 'Shipping Area' })
      .locator('xpath=following::*[@role="combobox"][1]');
    this.shippingPostCodeInput = page.locator('#text-field-shopping_pincode');

    this.uploadDocumentBtn = page.getByRole('button', { name: 'Upload Document' });
    this.noDocumentsText = page.getByText('No Documents Uploaded');
    this.fileInput = page.locator('input[type="file"]').first();
  }

  async gotoAdd() {
    await this.page.goto(ROUTES.ADD, { waitUntil: 'domcontentloaded' });
    await expect(this.addHeading).toBeVisible();
  }

  async selectMuiOption(comboboxLocator, optionText) {
    await comboboxLocator.click();
    const listbox = this.page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    await listbox.getByRole('option', { name: optionText, exact: true }).first().click();
  }

  async fillDateParts(sectionLocator, { year, month, day }) {
    const yearSpin = sectionLocator.getByRole('spinbutton', { name: 'Year' });
    const monthSpin = sectionLocator.getByRole('spinbutton', { name: 'Month' });
    const daySpin = sectionLocator.getByRole('spinbutton', { name: 'Day' });

    await yearSpin.click();
    await this.page.keyboard.type(String(year));
    await monthSpin.click();
    await this.page.keyboard.type(String(month).padStart(2, '0'));
    await daySpin.click();
    await this.page.keyboard.type(String(day).padStart(2, '0'));
  }

  async fillMandatoryFields({
    name,
    phone,
    gstTreatment = 'Consumer',
    gstNo,
    level = 'Retail',
    billingAddress = '12 South Car Street, Sivakasi',
    billingCountry = 'India',
    billingState = 'Tamil Nadu',
    billingCity = 'Sivakasi',
  }) {
    await this.basicDetailsTab.click();
    await this.nameInput.fill(name);
    await this.phoneInput.fill(phone);
    if (gstTreatment) {
      await this.selectMuiOption(this.gstTreatmentCombo, gstTreatment);
    }

    if (gstNo && (await this.gstNoInput.isVisible().catch(() => false))) {
      await this.gstNoInput.fill(gstNo);
    }

    if (level) {
      await this.additionalInfoTab.click();
      await this.selectMuiOption(this.levelCombo, level);
    }

    await this.addressDetailsTab.click();
    await this.billingAddressInput.fill(billingAddress);

    if (billingCountry) {
      await this.selectMuiOption(this.billingCountryCombo, billingCountry);
    }
    if (billingState) {
      await this.selectMuiOption(this.billingStateCombo, billingState);
    }
    if (billingCity) {
      await this.selectMuiOption(this.billingCityCombo, billingCity);
    }
  }

  async expectToast(message) {
    await expect(this.page.getByText(message)).toBeVisible({ timeout: 15000 });
  }
}

module.exports = { CustomerFormPage };
