const { expect } = require('@playwright/test');

class SalesViewPage {
  /**
   * Shared View POM for Sales Estimate View (Screen 08) and Sales Order View (Screen 12)
   * @param {import('@playwright/test').Page} page
   * @param {'estimate' | 'order'} moduleType
   */
  constructor(page, moduleType = 'estimate') {
    this.page = page;
    this.moduleType = moduleType;
    this.heading = page.getByRole('heading', {
      name: moduleType === 'estimate' ? 'Sales Estimate View' : 'Sales Order View',
    });

    this.backBtn = page.getByRole('button', { name: 'BACK' });
    this.editBtn = page.getByRole('button', { name: 'Edit' });
    this.printBtn = page.getByRole('button', { name: 'Print' });
    this.convertBtn = page.getByRole('button', { name: 'Convert' });

    this.itemRows = page.locator('table tbody tr');
    this.totalInWordsText = page.getByText(/Total In Words/i);
    this.forManagerText = page.getByText(/For Manager/i);
    this.timelineSection = page.getByText(/Created On/i);
    this.subTotalRow = page.getByText(/Sub\s*Total/i).first();
    this.grandTotalRow = page.getByText(/Grand\s*Total/i).last();
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.backBtn).toBeVisible();
    await expect(this.subTotalRow).toBeVisible({ timeout: 12000 });
  }

  async getBodyText() {
    return (await this.page.locator('main').innerText()).trim();
  }

  async getSummaryAmount(labelRegex) {
    const label = this.page.locator('main').getByText(labelRegex).first();
    await expect(label).toBeVisible();
    const parentText = await label.locator('xpath=..').innerText();
    return parentText.trim();
  }

  async getRowValues(rowIndex = 0) {
    const cells = this.itemRows.nth(rowIndex).locator('td');
    const count = await cells.count();
    const vals = [];
    for (let i = 0; i < count; i++) {
      vals.push((await cells.nth(i).innerText()).trim());
    }
    return vals;
  }
}

module.exports = { SalesViewPage };
