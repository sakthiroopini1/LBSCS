const { expect } = require('@playwright/test');

/**
 * Finds an input inside the item table by matching the column header text
 * (used for unnamed PRICE, QTY, and DISCOUNT cells).
 */
async function itemCell(page, headerName, rowIndex = 0) {
  const headers = page.getByRole('columnheader');
  await expect(headers.first()).toBeVisible({ timeout: 15000 });
  const count = await headers.count();
  let colIdx = -1;
  for (let i = 0; i < count; i++) {
    const txt = (await headers.nth(i).innerText()).trim().toUpperCase();
    if (txt === headerName.toUpperCase()) {
      colIdx = i;
      break;
    }
  }
  if (colIdx < 0) {
    throw new Error(`Column "${headerName}" not found in item table`);
  }
  const row = page.locator('tbody tr').nth(rowIndex);
  await expect(row).toBeVisible({ timeout: 10000 });
  return row.locator('td').nth(colIdx).locator('input').last();
}

/**
 * Navigates to a list screen and opens the first row's Edit, Duplicate, or View action.
 */
async function openFirstListRowAction(page, listHashUrl, actionName) {
  await page.goto(listHashUrl, { waitUntil: 'domcontentloaded' });
  await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
  const scroller = page.locator('.MuiDataGrid-virtualScroller').first();
  if (await scroller.count()) {
    await scroller.evaluate((el) => { el.scrollLeft = el.scrollWidth; }).catch(() => {});
  }
  const firstRow = page.locator('[role="row"]:not(.MuiDataGrid-rowSkeleton)')
    .filter({ has: page.getByRole('button') })
    .first();
  await expect(firstRow).toBeVisible({ timeout: 15000 });
  const btn = firstRow.getByRole('button').last();
  await btn.scrollIntoViewIfNeeded().catch(() => {});
  await btn.click();
  const menuItem = page.getByRole('menuitem', { name: actionName, exact: true });
  await expect(menuItem).toBeVisible({ timeout: 8000 });
  await menuItem.click();
  await page.waitForTimeout(1000);
}

const SCREEN_GROUPS = [
  {
    id: 'customer-add',
    module: 'Sales',
    screen: 'Customer Add',
    open: async (page) => {
      await page.goto('#/customer/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('textbox', { name: 'Enter Name' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'A1',
        severity: 'HIGH',
        label: 'Enter Opening Balance',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        optional: true,
        locate: async (p) => p.getByRole('textbox', { name: 'Enter Opening Balance' }),
      },
      {
        code: 'B1',
        severity: 'MEDIUM',
        label: 'Email',
        kind: 'email',
        expectedType: 'email',
        locate: async (p) => p.getByRole('textbox', { name: 'Email' }),
      },
      {
        code: 'B2',
        severity: 'MEDIUM',
        label: 'Enter Fssai No',
        kind: 'fssai',
        expectedType: '14-digit numeric ID',
        locate: async (p) => p.getByRole('textbox', { name: 'Enter Fssai No' }),
      },
      {
        code: 'B4',
        severity: 'MEDIUM',
        label: 'Enter the Mobile No',
        kind: 'phone',
        expectedType: 'digits-only phone',
        locate: async (p) => p.getByRole('textbox', { name: 'Enter the Mobile No' }),
      },
    ],
  },
  {
    id: 'customer-edit',
    module: 'Sales',
    screen: 'Customer Edit',
    open: async (page) => {
      await openFirstListRowAction(page, '#/customer/list/page/1', 'Edit');
      await expect(page.getByRole('textbox', { name: 'Enter Name' })).toBeVisible({ timeout: 15000 });
    },
    testSave: false,
    fields: [
      {
        code: 'B1-EDIT',
        severity: 'MEDIUM',
        label: 'Email',
        kind: 'email',
        expectedType: 'email',
        locate: async (p) => p.getByRole('textbox', { name: 'Email' }),
      },
      {
        code: 'B2-EDIT',
        severity: 'MEDIUM',
        label: 'Enter Fssai No',
        kind: 'fssai',
        expectedType: '14-digit numeric ID',
        locate: async (p) => p.getByRole('textbox', { name: 'Enter Fssai No' }),
      },
      {
        code: 'B3',
        severity: 'MEDIUM',
        label: 'Enter GST No',
        kind: 'gstin',
        expectedType: '15-char alphanumeric GSTIN',
        optional: true,
        locate: async (p) => p.getByRole('textbox', { name: 'Enter GST No' }),
      },
      {
        code: 'B4-EDIT',
        severity: 'MEDIUM',
        label: 'Enter the Mobile No',
        kind: 'phone',
        expectedType: 'digits-only phone',
        locate: async (p) => p.getByRole('textbox', { name: 'Enter the Mobile No' }),
      },
    ],
  },
  {
    id: 'purchase-order-add',
    module: 'Purchase',
    screen: 'Purchase Order Add',
    open: async (page) => {
      await page.goto('#/purchase/purchaseestimate/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'A3-PO-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-PO-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-PO-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
    ],
  },
  {
    id: 'stock-adjustment-add',
    module: 'Inventory',
    screen: 'Stock Adjustment Add',
    open: async (page) => {
      await page.goto('#/inventory/stockadjustment/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('spinbutton', { name: 'Qty' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'C2-SA-QTY',
        severity: 'LOW',
        label: 'Qty',
        kind: 'integer',
        expectedType: 'number (integer > 0)',
        locate: async (p) => p.getByRole('spinbutton', { name: 'Qty' }),
      },
    ],
  },
  {
    id: 'stock-wastage-add',
    module: 'Inventory',
    screen: 'Stock Wastage Add',
    open: async (page) => {
      await page.goto('#/inventory/stockwastage/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('spinbutton', { name: 'Qty' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'C2-SW-QTY',
        severity: 'LOW',
        label: 'Qty',
        kind: 'integer',
        expectedType: 'number (integer > 0)',
        locate: async (p) => p.getByRole('spinbutton', { name: 'Qty' }),
      },
    ],
  },
  {
    id: 'inventory-transit-add',
    module: 'Inventory',
    screen: 'Inventory Transit Add',
    open: async (page) => {
      await page.goto('#/inventory/inventorytransit/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('textbox', { name: 'Qty' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'A2',
        severity: 'HIGH',
        label: 'Qty',
        kind: 'integer',
        expectedType: 'number (integer > 0)',
        locate: async (p) => p.getByRole('textbox', { name: 'Qty' }),
      },
    ],
  },
  {
    id: 'sales-estimate-add',
    module: 'Sales',
    screen: 'Sales Estimate Add',
    open: async (page) => {
      await page.goto('#/sales/salesestimate/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'A3-SE-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-SE-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-SE-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
      {
        code: 'C4-SE-INS',
        severity: 'LOW',
        label: 'Insurance %',
        kind: 'percent',
        expectedType: 'number (0-100)',
        locate: async (p) => p.locator('#text-field-insurance_percentage'),
      },
      {
        code: 'C4-SE-PACK',
        severity: 'LOW',
        label: 'Packing %',
        kind: 'percent',
        expectedType: 'number (0-100)',
        locate: async (p) => p.locator('#text-field-packing_percentage'),
      },
    ],
  },
  {
    id: 'sales-order-add',
    module: 'Sales',
    screen: 'Sales Order Add',
    open: async (page) => {
      await page.goto('#/sales/salesorder/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'A3-SO-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-SO-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-SO-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
      {
        code: 'C4-SO-INS',
        severity: 'LOW',
        label: 'Insurance %',
        kind: 'percent',
        expectedType: 'number (0-100)',
        locate: async (p) => p.locator('#text-field-insurance_percentage'),
      },
      {
        code: 'C4-SO-PACK',
        severity: 'LOW',
        label: 'Packing %',
        kind: 'percent',
        expectedType: 'number (0-100)',
        locate: async (p) => p.locator('#text-field-packing_percentage'),
      },
    ],
  },
  {
    id: 'sales-order-edit',
    module: 'Sales',
    screen: 'Sales Order Edit',
    open: async (page) => {
      await openFirstListRowAction(page, '#/salesorder/list/page/1', 'Edit');
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: false,
    fields: [
      {
        code: 'C3-SO-NO',
        severity: 'LOW',
        label: 'Order No',
        kind: 'integer',
        expectedType: 'positive integer',
        locate: async (p) => p.getByRole('spinbutton', { name: 'Order No' }),
      },
      {
        code: 'A3-SOE-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-SOE-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-SOE-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
    ],
  },
  {
    id: 'sales-invoice-add',
    module: 'Sales',
    screen: 'Sales Invoice Add',
    open: async (page) => {
      await page.goto('#/sales/salesinvoice/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'A3-SI-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-SI-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-SI-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
      {
        code: 'C4-SI-INS',
        severity: 'LOW',
        label: 'Insurance %',
        kind: 'percent',
        expectedType: 'number (0-100)',
        locate: async (p) => p.locator('#text-field-insurance_percentage'),
      },
      {
        code: 'C4-SI-PACK',
        severity: 'LOW',
        label: 'Packing %',
        kind: 'percent',
        expectedType: 'number (0-100)',
        locate: async (p) => p.getByRole('spinbutton', { name: '0' }),
      },
    ],
  },
  {
    id: 'sales-invoice-edit',
    module: 'Sales',
    screen: 'Sales Invoice Edit',
    open: async (page) => {
      await openFirstListRowAction(page, '#/salesinvoice/list/page/1', 'Edit');
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: false,
    fields: [
      {
        code: 'C3-SI-NO',
        severity: 'LOW',
        label: 'Invoice No',
        kind: 'integer',
        expectedType: 'positive integer',
        locate: async (p) => p.getByRole('spinbutton', { name: 'Invoice No' }),
      },
      {
        code: 'A3-SIE-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-SIE-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-SIE-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
    ],
  },
  {
    id: 'sales-invoice-duplicate',
    module: 'Sales',
    screen: 'Sales Invoice Duplicate',
    open: async (page) => {
      await openFirstListRowAction(page, '#/salesinvoice/list/page/1', 'Duplicate');
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: false,
    fields: [
      {
        code: 'B3-SID-GST',
        severity: 'MEDIUM',
        label: 'Tax No',
        kind: 'gstin',
        expectedType: '15-char alphanumeric GSTIN',
        locate: async (p) => p.getByRole('textbox', { name: 'Tax No' }),
      },
      {
        code: 'C3-SID-NO',
        severity: 'LOW',
        label: 'Invoice No',
        kind: 'integer',
        expectedType: 'positive integer',
        locate: async (p) => p.getByRole('spinbutton', { name: 'Invoice No' }),
      },
      {
        code: 'A3-SID-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-SID-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-SID-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
    ],
  },
  {
    id: 'sales-payment-add',
    module: 'Sales',
    screen: 'Sales Payment Add',
    open: async (page) => {
      await page.goto('#/advancepayment/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('spinbutton', { name: 'Amount' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'C1-SP-AMT',
        severity: 'LOW',
        label: 'Amount',
        kind: 'decimal',
        expectedType: 'number (decimal > 0)',
        locate: async (p) => p.getByRole('spinbutton', { name: 'Amount' }),
      },
    ],
  },
  {
    id: 'sales-payment-return-add',
    module: 'Sales',
    screen: 'Sales Payment Return Add',
    open: async (page) => {
      await page.goto('#/advancepaymentreturn/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('spinbutton', { name: 'Amount', exact: true })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'C1-SPR-AMT',
        severity: 'LOW',
        label: 'Amount',
        kind: 'decimal',
        expectedType: 'number (decimal > 0)',
        locate: async (p) => p.getByRole('spinbutton', { name: 'Amount', exact: true }),
      },
    ],
  },
  {
    id: 'csir-add',
    module: 'Sales',
    screen: 'Customer Sales Invoice Return Add',
    open: async (page) => {
      await page.goto('#/sales/customersalesinvoicereturn/1/add', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: true,
    fields: [
      {
        code: 'A3-CSIR-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-CSIR-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-CSIR-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
    ],
  },
  {
    id: 'csir-edit',
    module: 'Sales',
    screen: 'Customer Sales Invoice Return Edit',
    open: async (page) => {
      await openFirstListRowAction(page, '#/customersalesinvoicereturn/list/page/1', 'Edit');
      await expect(page.getByRole('columnheader', { name: 'PRICE' })).toBeVisible({ timeout: 15000 });
    },
    testSave: false,
    fields: [
      {
        code: 'C3-CSIR-NO',
        severity: 'LOW',
        label: 'Invoice No',
        kind: 'integer',
        expectedType: 'positive integer',
        locate: async (p) => p.getByRole('spinbutton', { name: 'Invoice No' }),
      },
      {
        code: 'A3-CSIRE-PRICE',
        severity: 'HIGH',
        label: 'Item Row 1 PRICE',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'PRICE', 0),
      },
      {
        code: 'A3-CSIRE-QTY',
        severity: 'HIGH',
        label: 'Item Row 1 QTY',
        kind: 'integer',
        expectedType: 'number (integer)',
        locate: async (p) => itemCell(p, 'QTY', 0),
      },
      {
        code: 'A3-CSIRE-DISCOUNT',
        severity: 'HIGH',
        label: 'Item Row 1 DISCOUNT',
        kind: 'decimal',
        expectedType: 'number (decimal)',
        locate: async (p) => itemCell(p, 'DISCOUNT', 0),
      },
    ],
  },
];

module.exports = { SCREEN_GROUPS, itemCell, openFirstListRowAction };
