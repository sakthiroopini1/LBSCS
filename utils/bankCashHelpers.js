const { fillMuiDateGroup } = require('./muiDateHelper');

/**
 * Shared helpers for Bank & Cash Playwright test specs.
 */

function uniqueTag(prefix = 'QA_BC') {
  return `${prefix}_${Date.now().toString().slice(-6)}_${Math.floor(Math.random() * 90 + 10)}`;
}

function annotateBug(testInfo, type, description) {
  testInfo.annotations.push({ type, description });
}

/**
 * Open a MUI Select (div[role="combobox"]) or Autocomplete (input[role="combobox"])
 * and pick an option matching `optionTextOrRegex`.
 */
async function selectDropdownOption(page, combobox, optionTextOrRegex) {
  await combobox.scrollIntoViewIfNeeded().catch(() => {});
  const tag = await combobox.evaluate((el) => el.tagName.toLowerCase()).catch(() => 'div');

  if (tag === 'input') {
    await combobox.click();
    if (typeof optionTextOrRegex === 'string') {
      await combobox.fill('');
      await combobox.fill(optionTextOrRegex);
      await page.waitForTimeout(350);
    } else if (optionTextOrRegex instanceof RegExp) {
      await combobox.fill('');
      await page.waitForTimeout(250);
    }
  } else {
    await combobox.click();
  }

  const listbox = page.getByRole('listbox').first();
  await listbox.waitFor({ state: 'visible', timeout: 6000 });
  const option = listbox.getByRole('option', { name: optionTextOrRegex }).first();
  await option.waitFor({ state: 'visible', timeout: 5000 });
  const chosenText = (await option.innerText().catch(() => '')).trim();
  await option.click();
  await page.waitForTimeout(250);
  return chosenText;
}

/**
 * Open a MUI Select or Autocomplete and select the first enabled non-placeholder option.
 */
async function selectFirstValidOption(page, combobox, excludeRegex = /^(select|choose|--none--|payment method)/i) {
  await combobox.scrollIntoViewIfNeeded().catch(() => {});
  await combobox.click();

  const listbox = page.getByRole('listbox').first();
  await listbox.waitFor({ state: 'visible', timeout: 6000 });
  await page.waitForTimeout(250);

  const options = listbox.getByRole('option');
  const count = await options.count();
  for (let i = 0; i < count; i++) {
    const opt = options.nth(i);
    const disabled = (await opt.getAttribute('aria-disabled')) === 'true';
    const text = (await opt.innerText().catch(() => '')).trim();
    if (!disabled && text && !excludeRegex.test(text)) {
      await opt.click();
      await page.waitForTimeout(250);
      return text;
    }
  }
  await page.keyboard.press('Escape').catch(() => {});
  return '';
}

/**
 * Read all visible option texts from a MUI Select or Autocomplete and close it.
 */
async function getDropdownOptions(page, combobox) {
  await combobox.scrollIntoViewIfNeeded().catch(() => {});
  await combobox.click();
  const listbox = page.getByRole('listbox').first();
  const visible = await listbox.waitFor({ state: 'visible', timeout: 5000 }).then(() => true).catch(() => false);
  if (!visible) return [];
  await page.waitForTimeout(250);
  const texts = await listbox
    .getByRole('option')
    .allInnerTexts()
    .then((arr) => arr.map((s) => s.trim()).filter(Boolean))
    .catch(() => []);
  await page.keyboard.press('Escape').catch(() => {});
  await page.waitForTimeout(200);
  return texts;
}

/**
 * Parse currency/formatted numeric text like "₹ 1,250.50" or "-500.00" into a float.
 */
function parseAmount(raw) {
  const cleaned = String(raw || '').replace(/[^0-9.-]/g, '');
  const n = parseFloat(cleaned);
  return Number.isNaN(n) ? 0 : n;
}

/**
 * Fill a MUI X DatePicker [role="group"] using the repo's shared muiDateHelper.
 */
async function fillDateParts(page, year = '2026', month = '12', day = '12') {
  const group = page.locator('main [role="group"]').first();
  if (await group.isVisible({ timeout: 3000 }).catch(() => false)) {
    await fillMuiDateGroup(page, group, { year, month, day });
  }
}

/**
 * Look up an account's current balance on Account Balance List.
 */
async function getAccountBalance(page, accountBalanceListPage, accountName) {
  await accountBalanceListPage.goto();
  await page.waitForTimeout(600);
  await accountBalanceListPage.search(accountName);
  await page.waitForTimeout(800);

  const row = accountBalanceListPage.rows.filter({ hasText: accountName }).first();
  if (!(await row.isVisible({ timeout: 15000 }).catch(() => false))) {
    return null;
  }
  const cells = await row.locator('[role="gridcell"], td, .MuiDataGrid-cell').allInnerTexts().catch(() => []);
  const balanceText = cells[cells.length - 1] || '';
  return { raw: balanceText.trim(), numeric: parseAmount(balanceText) };
}

module.exports = {
  uniqueTag,
  annotateBug,
  selectDropdownOption,
  selectFirstValidOption,
  getDropdownOptions,
  parseAmount,
  fillDateParts,
  getAccountBalance,
};
