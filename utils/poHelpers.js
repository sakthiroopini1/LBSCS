const { expect } = require('@playwright/test');

const PO_URLS = {
  list: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseestimate/list/page/1',
  add: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/add',
  view: (id) => `https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/${id}`,
  edit: (id) => `https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/edit/${id}`,
};

function formatDateYYYYMMDD(dateObj = new Date()) {
  const yyyy = dateObj.getFullYear();
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const dd = String(dateObj.getDate()).padStart(2, '0');
  return `${yyyy}/${mm}/${dd}`;
}

function addDaysYYYYMMDD(dateObj, days) {
  const copy = new Date(dateObj);
  copy.setDate(copy.getDate() + days);
  return formatDateYYYYMMDD(copy);
}

function parseNumber(text) {
  if (!text) return 0;
  const cleaned = String(text).replace(/[₹,\s]/g, '').trim();
  const num = parseFloat(cleaned);
  return Number.isNaN(num) ? 0 : num;
}

function getListGrid(page) {
  return page.getByRole('grid');
}

function getListRows(page) {
  return getListGrid(page).locator('[role="rowgroup"] [role="row"]');
}

function getListCell(row, colIndex) {
  return row.locator('[role="gridcell"]').nth(colIndex);
}

function getListCellByField(row, field) {
  return row.locator(`[role="gridcell"][data-field="${field}"]`);
}

function getListColumnCells(page, colIndex) {
  return getListRows(page).locator(`[role="gridcell"]:nth-child(${colIndex + 1})`);
}

function getListColumnCellsByField(page, field) {
  return getListRows(page).locator(`[role="gridcell"][data-field="${field}"]`);
}

function getFormItemRows(page) {
  return page
    .locator('table tbody tr')
    .filter({ has: page.getByRole('button', { name: /expand row|collapse row/i }) });
}

function getRowAddButton(page, rowIndex) {
  return page.locator('table ~ div button').nth(rowIndex * 2);
}

function getRowDeleteButton(page, rowIndex) {
  return page.locator('table ~ div button').nth(rowIndex * 2 + 1);
}

async function gotoPOList(page) {
  await page.goto(PO_URLS.list, { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('columnheader', { name: 'ID', exact: true })).toBeVisible();
  await expect(getListRows(page).first()).toBeVisible();
}

async function gotoPOAdd(page) {
  await page.goto(PO_URLS.add, { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'Purchase Order Add' })).toBeVisible();
  await expect(page.getByRole('combobox').filter({ hasText: /Due On Receipt/i })).toBeVisible();
}

async function gotoPOView(page, id) {
  await page.goto(PO_URLS.view(id), { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'Purchase Order View' })).toBeVisible();
}

async function gotoPOEdit(page, id) {
  await page.goto(PO_URLS.edit(id), { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'Purchase Order Edit' })).toBeVisible();
  await expect(page.getByRole('combobox', { name: /Vendor Details/i })).not.toHaveValue('');
}

async function selectVendor(page, vendorQuery, exactOptionText = null) {
  const vendorInput = page.getByRole('combobox', { name: /Vendor Details/i });
  await vendorInput.click();
  await vendorInput.fill('');
  await vendorInput.pressSequentially(vendorQuery, { delay: 20 });

  const listbox = page.getByRole('listbox');
  await expect(listbox).toBeVisible();
  const option = exactOptionText
    ? listbox.getByRole('option', { name: new RegExp(exactOptionText, 'i') }).first()
    : listbox.getByRole('option').first();
  await expect(option).toBeVisible();
  await option.click();
}

async function selectItemInRow(page, rowIndex, itemQuery, exactOptionText = null) {
  const row = getFormItemRows(page).nth(rowIndex);
  const itemCombo = row.getByRole('combobox', { name: /Search item/i });
  await itemCombo.click();
  await itemCombo.fill('');
  await itemCombo.pressSequentially(itemQuery, { delay: 20 });

  const listbox = page.getByRole('listbox');
  await expect(listbox).toBeVisible();
  const option = exactOptionText
    ? listbox.getByRole('option', { name: new RegExp(exactOptionText, 'i') }).first()
    : listbox.getByRole('option').first();
  await expect(option).toBeVisible();
  await option.click();
}

async function setRowPriceAndQty(page, rowIndex, price, qty) {
  const row = getFormItemRows(page).nth(rowIndex);
  if (price !== undefined && price !== null) {
    const priceInput = row.locator('td').nth(3).getByRole('textbox');
    await priceInput.fill(String(price));
  }
  if (qty !== undefined && qty !== null) {
    const qtyInput = row.locator('td').nth(4).getByRole('textbox');
    await qtyInput.fill(String(qty));
  }
}

async function setDateSpinbutton(spinbutton, value) {
  await spinbutton.click();
  await spinbutton.pressSequentially(String(value), { delay: 15 });
}

async function openSearchFilterPanel(page) {
  await page.getByRole('button', { name: 'Search' }).first().click();
  await expect(page.getByRole('textbox', { name: 'Order ID' })).toBeVisible();
}

async function submitSearchFilter(page) {
  await page.getByRole('button', { name: 'Search' }).last().click();
  await expect(getListGrid(page)).toBeVisible();
}

async function openRowActionMenu(page, rowLocator) {
  const actionBtn = rowLocator.locator('[data-field="action"] button').first();
  await actionBtn.scrollIntoViewIfNeeded();
  await actionBtn.click();
  await expect(page.getByRole('menuitem', { name: 'View' })).toBeVisible();
}

function extractIdFromUrl(url) {
  const m = String(url || '').match(/\/(?:view|edit)\/(\d+)/);
  return m ? m[1] : null;
}

async function createSampleNewPO(
  page,
  vendorName = 'Kannan',
  itemQuery = 'AC',
  price = 100,
  qty = 1,
  stayOnView = false
) {
  await gotoPOAdd(page);
  await selectVendor(page, vendorName, vendorName);
  await selectItemInRow(page, 0, itemQuery);
  await setRowPriceAndQty(page, 0, price, qty);
  await page.getByRole('button', { name: 'SAVE' }).click();
  await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+|\/purchaseestimate\/list\//);
  const urlId = extractIdFromUrl(page.url());
  if (stayOnView && urlId) return urlId;
  await gotoPOList(page);
  if (urlId) return urlId;
  const firstId = (await getListCellByField(getListRows(page).first(), 'id').innerText()).trim();
  return firstId;
}

async function deletePOById(page, id) {
  const targetId = String(id || '').trim();
  if (!targetId || targetId === '4') return;
  try {
    await gotoPOList(page);
    const row = getListRows(page)
      .filter({ has: page.locator('[role="gridcell"][data-field="id"]').getByText(new RegExp(`^${targetId}$`)) })
      .first();
    if ((await row.count()) === 0) return;
    const statusText = (await getListCellByField(row, 'status').innerText()).trim();
    if (statusText !== 'New') return;
    await openRowActionMenu(page, row);
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const deleteRespPromise = page
      .waitForResponse((res) => res.url().includes('/delete/') && res.request().method() === 'DELETE', {
        timeout: 10000,
      })
      .catch(() => null);
    await dialog.getByRole('button', { name: 'Yes' }).click();
    const deleteResp = await deleteRespPromise;
    await expect(dialog).toBeHidden();
    if (deleteResp && deleteResp.status() < 400) {
      await expect(
        getListColumnCellsByField(page, 'id').filter({ hasText: new RegExp(`^${targetId}$`) })
      ).toHaveCount(0);
    }
  } catch {
    // Best-effort cleanup: backend soft-delete can return 400 (Duplicate entry quoteCode_isActive)
  }
}

module.exports = {
  PO_URLS,
  formatDateYYYYMMDD,
  addDaysYYYYMMDD,
  parseNumber,
  getListGrid,
  getListRows,
  getListCell,
  getListCellByField,
  getListColumnCells,
  getListColumnCellsByField,
  getFormItemRows,
  getRowAddButton,
  getRowDeleteButton,
  gotoPOList,
  gotoPOAdd,
  gotoPOView,
  gotoPOEdit,
  selectVendor,
  selectItemInRow,
  setRowPriceAndQty,
  setDateSpinbutton,
  openSearchFilterPanel,
  submitSearchFilter,
  openRowActionMenu,
  extractIdFromUrl,
  createSampleNewPO,
  deletePOById,
};
