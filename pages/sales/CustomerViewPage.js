const { expect } = require('@playwright/test');

class CustomerViewPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Customer View' });
    this.editBtn = page.getByRole('button', { name: 'Edit' });
    this.backBtn = page.getByRole('button', { name: 'BACK' });

    this.overviewTab = page.getByRole('button', { name: 'Overview' });
    this.salesTab = page.getByRole('button', { name: 'Sales', exact: true });
    this.purchaseTab = page.getByRole('button', { name: 'Purchase', exact: true });
    this.documentsTab = page.getByRole('button', { name: 'Documents', exact: true });

    this.newInvoiceBtn = page.getByRole('button', { name: 'New Invoice' });
    this.newQuoteBtn = page.getByRole('button', { name: 'New Quote' });
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
  }
}

module.exports = { CustomerViewPage };
