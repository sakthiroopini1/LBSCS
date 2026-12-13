import { expect } from '@playwright/test';
import { D } from '../test-data/inventory/inventoryTestData';

export const SUBMENUS = [
  'Inventory Stock',
  'Stock Adjustment',
  'Stock Wastage',
  'Inventory Transit',
  'Exceed Min Stock Product',
  'Stock Trace',
];

const USER = process.env.LOGIN_USERNAME ?? process.env.LBSCS_USER ?? 'lbscsreact@stutzen.me';
const PASSWORD = process.env.LOGIN_PASSWORD ?? process.env.LBSCS_PASSWORD ?? 'Admin@123';
const BETA_ROOT = process.env.BETA_ROOT_URL ?? 'https://lbscsv2react.accozen.co.in/v2/#/';

// ------------------------------------------------------------------ login & navigation

/** Waits for an element. If it does not show up (blank page / stuck page), refreshes and tries again. */
async function visibleOrReload(page, locator, tries = 4, wait = 20000) {
  for (let i = 0; i < tries; i++) {
    try {
      await expect(locator).toBeVisible({ timeout: wait });
      return;
    } catch (e) {
      if (i === tries - 1) throw e;
      await page.reload({ waitUntil: 'domcontentloaded' });
    }
  }
}

export async function login(page) {
  const drawerBtn = page.getByRole('button', { name: 'open drawer' });
  await page.goto(BETA_ROOT, { waitUntil: 'domcontentloaded', timeout: 60000 });

  // Fast path: storageState from auth.setup.js is already authenticated
  const userInput = page.getByRole('textbox', { name: 'Enter Username' });
  await expect(drawerBtn.or(userInput).first()).toBeVisible({ timeout: 30000 }).catch(() => {});
  if ((await drawerBtn.isVisible().catch(() => false)) && !page.url().includes('sso.accozen.co.in')) {
    return;
  }

  // Fallback: perform SSO login if storageState was absent or expired
  if (!page.url().includes('sso.accozen.co.in')) {
    await page.goto('https://sso.accozen.co.in/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  }
  await userInput.fill(USER);
  await page.getByRole('textbox', { name: 'Enter Password' }).fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign In' }).click();

  await visibleOrReload(page, page.getByRole('heading', { name: 'My Apps' }));
  await page.getByRole('button', { name: 'Open App' }).click();

  await page.goto('https://lbscsv2react.accozen.co.in/public/admin/#/dashboard', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  const beta = page.getByRole('button', { name: 'Switch to Beta 2.0 Version' });
  await visibleOrReload(page, beta.or(drawerBtn).first());
  if (await beta.isVisible()) {
    await beta.click();
    await page.waitForURL('**/v2/#/**', { timeout: 60000 });
  }
  await expect(drawerBtn).toBeVisible({ timeout: 90000 });
}

export async function expandInventory(page) {
  const stockLink = page.getByRole('link', { name: 'Inventory Stock' });
  const openDrawer = page.getByRole('button', { name: 'open drawer' });
  const inventory = page.getByText('Inventory', { exact: true });

  // Keep trying until the "Inventory Stock" link is visible
  await expect(async () => {
    if (await stockLink.isVisible()) return;

    if (await inventory.isVisible()) {
      await inventory.click();
    } else if (await openDrawer.isVisible()) {
      await openDrawer.click();
      await page.waitForTimeout(300);
      if (!(await stockLink.isVisible()) && (await inventory.isVisible())) {
        await inventory.click();
      }
    }
    await expect(stockLink).toBeVisible({ timeout: 3000 });
  }).toPass({ timeout: 60000, intervals: [1000] });
}

/** Verifies a Beta 2.0 list screen via its visible breadcrumb header paragraph. */
export async function expectListScreen(page, screen) {
  await expect(page.locator('p.bread-crumbs-header-txt').filter({ hasText: screen })).toBeVisible({ timeout: 60000 });
}

export async function openScreen(page, screen) {
  await expandInventory(page);
  await page.getByRole('link', { name: screen }).click();
  await expectListScreen(page, screen);
}

// ------------------------------------------------------------------ dates & numbers
const pad = (n) => String(n).padStart(2, '0');
export const num = (s) => parseFloat(String(s).replace(/,/g, ''));

/** YYYY/MM/DD for a day of the current month (monthOffset -1 = previous month). */
export function dateStr(day, monthOffset = 0) {
  const d = new Date();
  const t = new Date(d.getFullYear(), d.getMonth() + monthOffset, day);
  return `${t.getFullYear()}/${pad(t.getMonth() + 1)}/${pad(t.getDate())}`;
}
export const today = () => dateStr(new Date().getDate());
/** Matches either DD/MM/YYYY or YYYY/MM/DD in "Result Based On To Date" breadcrumbs. */
export function todayBreadcrumbRegex() {
  const d = new Date();
  const dd = pad(d.getDate());
  const mm = pad(d.getMonth() + 1);
  const yyyy = d.getFullYear();
  return new RegExp(`(${dd}\\/${mm}\\/${yyyy}|${yyyy}\\/${mm}\\/${dd})`);
}
export function dateOf(s) {
  const parts = s.split('/').map(Number);
  // Supports both YYYY/MM/DD and DD/MM/YYYY
  if (parts[0] > 31) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date(parts[2], parts[1] - 1, parts[0]);
}

// ------------------------------------------------------------------ grid
// Exclude loading skeletons and category/product group header rows (which only have 1 gridcell)
export const rows = (page) =>
  page.locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton):has([role="gridcell"][aria-colindex="2"])');

async function headerInfo(page) {
  return page.locator('.MuiDataGrid-columnHeader').evaluateAll((hs) =>
    hs.map((h, i) => ({
      text: (h.textContent ?? '').trim(),
      col: h.getAttribute('aria-colindex') ?? String(i + 1),
    })),
  );
}

export async function headers(page) {
  return (await headerInfo(page)).map((h) => h.text);
}

export async function colValues(page, header) {
  const info = (await headerInfo(page)).find((h) => h.text === header);
  expect(info, `column "${header}" exists`).toBeTruthy();
  return rows(page).evaluateAll(
    (rs, col) =>
      rs.map((r) => (r.querySelector(`[role="gridcell"][aria-colindex="${col}"]`)?.textContent ?? '').trim()),
    info.col,
  );
}

/** Total rows matching the current filter (counts across pages when pagination is enabled). */
export async function rowTotal(page) {
  await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {});
  await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  let total = await rows(page).count();
  const nextBtn = page.getByRole('button', { name: 'Go to next page' });
  while ((await nextBtn.count()) > 0 && !(await nextBtn.isDisabled().catch(() => true))) {
    await nextBtn.click();
    await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {});
    await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    total += await rows(page).count();
  }
  return total;
}

// ------------------------------------------------------------------ filter panel & dropdowns
export async function openFilter(page) {
  const reset = page.getByRole('button', { name: 'Reset' });
  if (!(await reset.isVisible())) await page.getByRole('button', { name: 'Search' }).first().click();
  await expect(reset).toBeVisible({ timeout: 60000 });
}

export async function applySearch(page) {
  await page.getByRole('button', { name: 'Search' }).last().click();
  // wait up to 60s for the results to finish loading (does not fail if the network never goes quiet)
  await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {});
  await page.locator('.MuiDataGrid-rowSkeleton').first().waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
}

export async function closeColumnsPanel(page) {
  const closeBtn = page.getByRole('tooltip').getByRole('button').first();
  if (await closeBtn.isVisible().catch(() => false)) {
    await closeBtn.click();
  } else {
    await page.keyboard.press('Escape');
  }
}

/** Types into an async product filter autocomplete and picks the matching option. */
export async function pickProductFilter(page, placeholder, product) {
  const input = page.getByPlaceholder(placeholder);
  await input.click();
  await input.fill('');
  await input.pressSequentially(product.split(' (')[0], { delay: 30 });
  await page.getByRole('option', { name: product }).first().click();
}

/** Dropdowns are clicked via visible label/combobox, then the first matching option. */
export async function selectOption(page, shown, target) {
  await page
    .getByText(shown, { exact: true })
    .or(page.getByRole('combobox', { name: shown, exact: true }))
    .or(page.getByRole('option', { name: shown, exact: true }))
    .first()
    .click();
  await page.getByRole('option', { name: target, exact: true }).first().click();
}

export async function stockStatusFilter(page, label) {
  await openFilter(page);
  await selectOption(page, 'All', label);
  await applySearch(page);
}

// ------------------------------------------------------------------ add forms
export async function pickDay(page, day, monthsBack = 0) {
  await page.getByRole('button', { name: /Choose date/ }).first().click();
  for (let i = 0; i < monthsBack; i++) await page.getByRole('button', { name: 'Previous month' }).click();
  await page.getByRole('gridcell', { name: String(day), exact: true }).first().click();
  await page.getByRole('button', { name: 'OK' }).click();
}

export async function expectDateEmpty(page, groupName) {
  const scope = groupName ? page.getByRole('group', { name: groupName }) : page;
  await expect(scope.getByRole('button', { name: 'Choose date', exact: true }).first()).toBeVisible();
}

export async function expectDateSelected(page, groupName) {
  const scope = groupName ? page.getByRole('group', { name: groupName }) : page;
  await expect(scope.getByRole('button', { name: /Choose date, selected date is/ }).first()).toBeVisible();
}

export async function pickProduct(page, rowIdx, product) {
  await page.getByPlaceholder('Product Name').nth(rowIdx).click();
  await page.getByRole('option', { name: product }).first().click();
}

// items = [{ product: '...', qty: '10' }, ...]
async function fillItems(page, items) {
  for (let i = 0; i < items.length; i++) {
    if (i > 0) await page.getByRole('button', { name: /^\+?\s*Add More$/i }).click();
    await pickProduct(page, i, items[i].product);
    await page.getByPlaceholder('Qty').nth(i).fill(items[i].qty);
  }
}

/** Stock Adjustment / Stock Wastage: + Add New -> date -> items -> SAVE -> back on list. */
export async function createEntry(page, listHeading, items, day = D.day) {
  await page.getByRole('button', { name: '+ Add New' }).click();
  await pickDay(page, day);
  await fillItems(page, items);
  await page.getByRole('button', { name: 'SAVE' }).click();
  await expectListScreen(page, listHeading);
}

/** Inventory Transit: From Cost Center is always Main Branch (business rule). */
export async function createTransit(page, o) {
  // o = { type: 'Adjustment' | 'Wastage', items: [...], comment?: string, day?: number }
  await page.getByRole('button', { name: '+ Add New' }).click();
  await expect(page.getByRole('heading', { name: 'Inventory Transit Add' })).toBeVisible();
  await pickDay(page, o.day ?? D.day);
  await selectOption(page, 'Select Cost Center', D.mainBranch);
  await selectOption(page, 'Select Type', o.type);
  if (o.comment) await page.getByPlaceholder('Comments').fill(o.comment);
  await fillItems(page, o.items);
  await page.getByRole('button', { name: 'SAVE' }).click();
  await expectListScreen(page, 'Inventory Transit');
  await expect(rows(page).first()).toBeVisible();
}

export async function openRowMenu(page, rowIdx = 0) {
  await rows(page).nth(rowIdx).getByRole('button').last().click();
}

/** Runs Accept / Reject on the newest transit (top row) and returns its ID. */
export async function actOnTopTransit(page, action) {
  const id = (await colValues(page, 'ID'))[0];
  await openRowMenu(page, 0);
  await page.getByRole('menuitem', { name: action }).click();
  return id;
}

export async function statusOf(page, id) {
  const ids = await colValues(page, 'ID');
  return (await colValues(page, 'STATUS'))[ids.indexOf(id)];
}

// ------------------------------------------------------------------ cross-screen readers
/** Current quantity of one SKU in one cost center, read from Inventory Stock (0 if no row). */
export async function stockOf(page, sku, costCenter) {
  await openScreen(page, 'Inventory Stock');
  await openFilter(page);
  await page.getByRole('textbox', { name: 'Product SKU' }).fill(sku);
  await selectOption(page, 'All Cost Center', costCenter);
  await applySearch(page);
  await page.waitForTimeout(500);
  if ((await rows(page).count()) === 0) return 0;
  const skus = await colValues(page, 'SKU');
  const ccs = await colValues(page, 'COST CENTER');
  const qty = await colValues(page, 'QUANTITY');
  const i = skus.findIndex((s, k) => s === sku && ccs[k] === costCenter);
  return i === -1 ? 0 : num(qty[i]);
}

/** Number of Stock Trace entries for one product. */
export async function traceCount(page, product) {
  await openScreen(page, 'Stock Trace');
  await openFilter(page);
  await pickProductFilter(page, 'Product Details', product);
  await applySearch(page);
  return rowTotal(page);
}