const fs = require('fs');
const path = require('path');

const JSON_DIR = path.resolve(__dirname, 'output/json');
const OUT_DIR = path.resolve(__dirname, '../../pages/purchase');

const SCREEN_DEFS = [
  {
    id: 'purchase-invoice-list',
    className: 'PurchaseInvoiceListPage',
    screenName: 'Purchase Invoice List',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/list/page/1',
  },
  {
    id: 'purchase-invoice-add',
    className: 'PurchaseInvoiceAddPage',
    screenName: 'Purchase Invoice Add',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/add',
  },
  {
    id: 'purchase-invoice-edit',
    className: 'PurchaseInvoiceEditPage',
    screenName: 'Purchase Invoice Edit',
    type: 'edit',
    fallbackJsonId: 'purchase-invoice-add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7',
  },
  {
    id: 'purchase-invoice-view',
    className: 'PurchaseInvoiceViewPage',
    screenName: 'Purchase Invoice View',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7',
  },
  {
    id: 'purchase-payment-list',
    className: 'PurchasePaymentListPage',
    screenName: 'Purchase Payment List',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/list/page/1',
  },
  {
    id: 'purchase-payment-add',
    className: 'PurchasePaymentAddPage',
    screenName: 'Purchase Payment Add',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseAdvPayReceipt/1/add',
  },
  {
    id: 'purchase-payment-view',
    className: 'PurchasePaymentViewPage',
    screenName: 'Purchase Payment View',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/1/view/133',
  },
  {
    id: 'purchase-payment-return-list',
    className: 'PurchasePaymentReturnListPage',
    screenName: 'Purchase Payment Return List',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/list/page/1',
  },
  {
    id: 'purchase-payment-return-add',
    className: 'PurchasePaymentReturnAddPage',
    screenName: 'Purchase Payment Return Add',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchasepaymentreturn/1/add',
  },
  {
    id: 'purchase-payment-return-view',
    className: 'PurchasePaymentReturnViewPage',
    screenName: 'Purchase Payment Return View',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchasepaymentreturn/1/view/124',
  },
  {
    id: 'goods-received-note-list',
    className: 'GoodsReceivedNoteListPage',
    screenName: 'Goods Received Note List',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/goodsReceivedNote/list/page/1',
  },
  {
    id: 'goods-received-note-add',
    className: 'GoodsReceivedNoteAddPage',
    screenName: 'Goods Received Note Add',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/add',
  },
  {
    id: 'goods-received-note-edit',
    className: 'GoodsReceivedNoteEditPage',
    screenName: 'Goods Received Note Edit',
    type: 'edit',
    fallbackJsonId: 'goods-received-note-add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/edit/3',
  },
  {
    id: 'goods-received-note-view',
    className: 'GoodsReceivedNoteViewPage',
    screenName: 'Goods Received Note View',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/view/3',
  },
  {
    id: 'purchase-order-list',
    className: 'PurchaseOrderListPage',
    screenName: 'Purchase Order List',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseestimate/list/page/1',
  },
  {
    id: 'purchase-order-add',
    className: 'PurchaseOrderAddPage',
    screenName: 'Purchase Order Add',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/add',
  },
  {
    id: 'purchase-order-view',
    className: 'PurchaseOrderViewPage',
    screenName: 'Purchase Order View',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/4',
  },
];

function esc(str) {
  return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function toCamelCase(raw, fallback) {
  const cleaned = String(raw || '')
    .replace(/\*/g, '')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim();
  if (!cleaned) return fallback;
  const parts = cleaned.split(/\s+/);
  let res = parts
    .map((p, idx) => (idx === 0 ? p.toLowerCase() : p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()))
    .join('');
  if (/^[0-9]/.test(res)) res = 'field' + res;
  return res || fallback;
}

function suffixForRole(role) {
  if (role === 'button') return 'Button';
  if (role === 'link') return 'Link';
  if (role === 'combobox') return 'Select';
  if (role === 'checkbox') return 'Checkbox';
  if (role === 'radio') return 'Radio';
  if (role === 'switch') return 'Switch';
  if (role === 'tab') return 'Tab';
  if (role === 'spinbutton') return 'Input';
  if (role === 'textbox' || role === 'searchbox') return 'Input';
  if (role === 'file') return 'FileInput';
  return 'Control';
}

function buildLocatorExpr(ctrl) {
  // Handle date picker button whose name includes today's date
  if (ctrl.role === 'button' && /^Choose date/i.test(ctrl.name || '')) {
    if (ctrl.groupLabel) {
      return `page.getByRole('group', { name: '${esc(ctrl.groupLabel)}' }).getByRole('button', { name: /^Choose date/i })`;
    }
    return `page.getByRole('button', { name: /^Choose date/i })`;
  }

  // Handle group spinbuttons (Day / Month / Year)
  if (ctrl.groupLabel && ctrl.name) {
    return `page.getByRole('group', { name: '${esc(ctrl.groupLabel)}' }).getByRole('${ctrl.role}', { name: '${esc(ctrl.name)}' })`;
  }

  // Handle unlabelled table cells by column index + column header comment
  if (ctrl.inTable && ctrl.unlabelledCell && ctrl.columnHeader && typeof ctrl.colIndex === 'number') {
    if (ctrl.role === 'combobox') {
      return `this.itemCell(0, ${ctrl.colIndex}, 'combobox') /* ${ctrl.columnHeader} */`;
    }
    return `this.itemCell(0, ${ctrl.colIndex}, 'input') /* ${ctrl.columnHeader} */`;
  }

  // Handle named role locators
  if (ctrl.role && ctrl.name && ctrl.role !== 'file') {
    const exactOpt = ctrl.role === 'spinbutton' ? `, exact: true` : '';
    if (ctrl.section === 'dialog') {
      return `page.getByRole('dialog').getByRole('${ctrl.role}', { name: '${esc(ctrl.name)}'${exactOpt} })`;
    }
    if (ctrl.section === 'tooltip') {
      return `page.getByRole('tooltip').getByRole('${ctrl.role}', { name: '${esc(ctrl.name)}'${exactOpt} })`;
    }
    return `page.getByRole('${ctrl.role}', { name: '${esc(ctrl.name)}'${exactOpt} })`;
  }

  // Handle label / placeholder / testId / stableId
  if (ctrl.labelText) {
    return `page.getByLabel('${esc(ctrl.labelText)}')`;
  }
  if (ctrl.placeholder) {
    return `page.getByPlaceholder('${esc(ctrl.placeholder)}')`;
  }
  if (ctrl.testId) {
    return `page.getByTestId('${esc(ctrl.testId)}')`;
  }
  if (ctrl.stableId && !/^:r|mui-/i.test(ctrl.stableId)) {
    return `page.locator('#${esc(ctrl.stableId)}')`;
  }

  // Handle MUI Select comboboxes identified by nearestHeading
  if (ctrl.role === 'combobox' && ctrl.nearestHeading) {
    return `page.locator('div').filter({ has: page.getByRole('heading', { name: '${esc(ctrl.nearestHeading)}', exact: true }) }).last().getByRole('combobox').first()`;
  }

  // Handle file upload input
  if (ctrl.role === 'file' || ctrl.inputType === 'file') {
    return `page.locator('input[type="file"]')`;
  }

  // Fallback: clean CSS without generated IDs/classes
  if (ctrl.locatorHint && !ctrl.locatorHint.includes('xpath') && !/:r\w+:|css-/.test(ctrl.locatorHint)) {
    return ctrl.locatorHint;
  }

  return `page.locator('${ctrl.tag || '*'}')`;
}

function derivePropertyName(ctrl, usedNames) {
  let base = '';
  if (ctrl.role === 'button' && /^Choose date/i.test(ctrl.name || '')) {
    base = toCamelCase(ctrl.groupLabel || 'date', 'date') + 'Picker';
  } else if (ctrl.groupLabel && ctrl.name) {
    base = toCamelCase(`${ctrl.groupLabel} ${ctrl.name}`, 'datePart');
  } else if (ctrl.inTable && ctrl.columnHeader && ctrl.unlabelledCell) {
    base = toCamelCase(`item ${ctrl.columnHeader}`, 'itemCell');
  } else if (ctrl.name) {
    base = toCamelCase(ctrl.name, 'control');
  } else if (ctrl.nearestHeading) {
    base = toCamelCase(ctrl.nearestHeading, 'field');
  } else if (ctrl.placeholder) {
    base = toCamelCase(ctrl.placeholder, 'field');
  } else if (ctrl.stableId) {
    base = toCamelCase(ctrl.stableId.replace(/^text-field-|^autocomplete-/, ''), 'field');
  } else if (ctrl.role === 'file') {
    base = 'attachment';
  } else {
    base = 'unnamed';
  }

  const suffix = suffixForRole(ctrl.role);
  let prop = base.toLowerCase().endsWith(suffix.toLowerCase()) ? base : `${base}${suffix}`;
  if (usedNames.has(prop)) {
    let idx = 2;
    while (usedNames.has(`${prop}${idx}`)) idx += 1;
    prop = `${prop}${idx}`;
  }
  usedNames.add(prop);
  return prop;
}

function generateClass(def, data) {
  const controls = (data?.interactiveControls || []).filter((c) => {
    // Skip duplicate unnamed icon buttons in tables or generic MuiSelect pagination
    if (c.locatorStrategy === 'row-action') return false;
    if (!c.name && !c.nearestHeading && !c.placeholder && !c.stableId && !c.columnHeader && c.role !== 'file') {
      return false;
    }
    return true;
  });

  const usedNames = new Set(['page', 'url', 'toastAlert', 'inlineErrors']);
  const propEntries = [];
  const formFields = [];

  for (const ctrl of controls) {
    const propName = derivePropertyName(ctrl, usedNames);
    const expr = buildLocatorExpr(ctrl);
    propEntries.push({ propName, expr, ctrl });
    if (['textbox', 'spinbutton', 'combobox', 'checkbox', 'file'].includes(ctrl.role) && !ctrl.inTable) {
      formFields.push({ propName, ctrl });
    }
  }

  const hasTable = (data?.tableHeaders || []).length > 0;
  const headingText = def.screenName;

  const lines = [];
  lines.push(`/**`);
  lines.push(` * Page Object Model for ${def.screenName}`);
  lines.push(` * URL: ${def.url}`);
  lines.push(` */`);
  lines.push(`class ${def.className} {`);
  lines.push(`  /**`);
  lines.push(`   * @param {import('@playwright/test').Page} page`);
  lines.push(`   */`);
  lines.push(`  constructor(page) {`);
  lines.push(`    this.page = page;`);
  lines.push(`    this.url = '${esc(def.url)}';`);
  lines.push(`    this.heading = page.getByRole('heading', { name: '${esc(headingText)}' }).first();`);
  lines.push(`    this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');`);
  lines.push(`    this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');`);

  for (const p of propEntries) {
    lines.push(`    this.${p.propName} = ${p.expr};`);
  }

  if (def.id === 'purchase-invoice-add' || def.id === 'purchase-invoice-edit' || def.id === 'purchase-order-add') {
    lines.push(`    this.roundOffInput = page.locator('main input[type="number"]:not([disabled])').last();`);
  }

  if (def.type === 'list') {
    lines.push(`    this.rows = page.locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton), tbody tr');`);
    lines.push(`    this.columnsTooltip = page.getByRole('tooltip');`);
    lines.push(`    this.menuView = page.getByRole('menuitem', { name: 'View' });`);
    lines.push(`    this.menuEdit = page.getByRole('menuitem', { name: 'Edit' });`);
    lines.push(`    this.menuDelete = page.getByRole('menuitem', { name: 'Delete' });`);
    lines.push(`    this.confirmDialog = page.getByRole('dialog');`);
  }

  lines.push(`  }`);
  lines.push('');
  lines.push(`  async goto() {`);
  lines.push(`    if (this.page.url() === this.url) {`);
  lines.push(`      await this.page.reload({ waitUntil: 'domcontentloaded' });`);
  lines.push(`    } else {`);
  lines.push(`      await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });`);
  lines.push(`    }`);
  lines.push(`    await this.page.waitForLoadState('networkidle').catch(() => {});`);
  lines.push(`  }`);
  lines.push('');
  lines.push(`  async getToastMessages() {`);
  lines.push(`    return this.toastAlert.allInnerTexts().then((arr) => arr.map((s) => s.trim()).filter(Boolean)).catch(() => []);`);
  lines.push(`  }`);
  lines.push('');
  lines.push(`  async getInlineErrors() {`);
  lines.push(`    return this.inlineErrorMessages.allInnerTexts().then((arr) => arr.map((s) => s.trim()).filter(Boolean)).catch(() => []);`);
  lines.push(`  }`);

  if (hasTable && (def.type === 'add' || def.type === 'edit')) {
    lines.push('');
    lines.push(`  /**`);
    lines.push(`   * Locates an unlabelled input or combobox inside the item table by row and column index.`);
    lines.push(`   * @param {number} rowIndex`);
    lines.push(`   * @param {number} colIndex`);
    lines.push(`   * @param {'input' | 'combobox'} [kind='input']`);
    lines.push(`   */`);
    lines.push(`  itemCell(rowIndex, colIndex, kind = 'input') {`);
    lines.push(`    const cell = this.page.locator('tbody tr').nth(rowIndex).locator('td').nth(colIndex);`);
    lines.push(`    return kind === 'combobox' ? cell.getByRole('combobox').first() : cell.locator('input').last();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async getItemCellByHeader(rowIndex, columnHeader, kind = 'input') {`);
    lines.push(`    const headers = await this.page.getByRole('columnheader').allInnerTexts();`);
    lines.push(`    const colIdx = headers.findIndex((h) => h.trim().toUpperCase() === columnHeader.trim().toUpperCase());`);
    lines.push(`    if (colIdx < 0) throw new Error(\`Column "\${columnHeader}" not found\`);`);
    lines.push(`    const cell = this.page.locator('tbody tr').nth(rowIndex).locator('td').nth(colIdx);`);
    lines.push(`    return kind === 'combobox' ? cell.getByRole('combobox').first() : cell.locator('input').last();`);
    lines.push(`  }`);
  }

  if (def.type === 'add' || def.type === 'edit') {
    lines.push('');
    lines.push(`  async selectAutocomplete(inputLocator, searchText, optionText) {`);
    lines.push(`    await inputLocator.click();`);
    lines.push(`    await inputLocator.fill(searchText);`);
    lines.push(`    const listbox = this.page.getByRole('listbox').first();`);
    lines.push(`    await listbox.waitFor({ state: 'visible', timeout: 10000 });`);
    lines.push(`    if (optionText) {`);
    lines.push(`      await listbox.getByRole('option', { name: new RegExp(optionText, 'i') }).first().click();`);
    lines.push(`    } else {`);
    lines.push(`      await listbox.getByRole('option').first().click();`);
    lines.push(`    }`);
    lines.push(`    const dlg = this.page.getByRole('dialog').first();`);
    lines.push(`    if (await dlg.isVisible({ timeout: 500 }).catch(() => false)) {`);
    lines.push(`      const okBtn = dlg.getByRole('button', { name: /^OK$/i }).first();`);
    lines.push(`      if (await okBtn.isVisible().catch(() => false)) await okBtn.click();`);
    lines.push(`    }`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async selectDropdown(comboLocator, optionText) {`);
    lines.push(`    await comboLocator.click();`);
    lines.push(`    const listbox = this.page.getByRole('listbox').first();`);
    lines.push(`    await listbox.waitFor({ state: 'visible', timeout: 8000 });`);
    lines.push(`    await listbox.locator('[role="option"]:not([aria-disabled="true"])').filter({ hasText: new RegExp(optionText, 'i') }).first().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  /**`);
    lines.push(`   * Fills form fields provided in data keyed by property name.`);
    lines.push(`   * @param {Record<string, string | boolean>} data`);
    lines.push(`   */`);
    lines.push(`  async fillForm(data = {}) {`);
    lines.push(`    for (const [key, value] of Object.entries(data)) {`);
    lines.push(`      const loc = this[key];`);
    lines.push(`      if (!loc) continue;`);
    lines.push(`      if (typeof value === 'boolean') {`);
    lines.push(`        const checked = await loc.isChecked().catch(() => false);`);
    lines.push(`        if (checked !== value) await loc.click();`);
    lines.push(`      } else if (key.endsWith('Select')) {`);
    lines.push(`        const tag = await loc.evaluate((el) => el.tagName.toLowerCase()).catch(() => 'div');`);
    lines.push(`        if (tag === 'input') {`);
    lines.push(`          await this.selectAutocomplete(loc, String(value), String(value));`);
    lines.push(`        } else {`);
    lines.push(`          await this.selectDropdown(loc, String(value));`);
    lines.push(`        }`);
    lines.push(`      } else {`);
    lines.push(`        await loc.fill(String(value));`);
    lines.push(`      }`);
    lines.push(`    }`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async save() {`);
    lines.push(`    await this.page.getByRole('button', { name: 'SAVE', exact: true }).click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async reset() {`);
    lines.push(`    await this.page.getByRole('button', { name: 'RESET', exact: true }).click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async back() {`);
    lines.push(`    await this.page.getByRole('button', { name: 'BACK', exact: true }).click();`);
    lines.push(`  }`);
  } else if (def.type === 'list') {
    lines.push('');
    lines.push(`  async openSearchPanel() {`);
    lines.push(`    await this.page.getByRole('button', { name: 'Search' }).first().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async search(text) {`);
    lines.push(`    await this.openSearchPanel();`);
    lines.push(`    const filterInput = this.page.locator('#filter-popover input:not([type="hidden"])').first();`);
    lines.push(`    if (await filterInput.isVisible({ timeout: 1500 }).catch(() => false)) {`);
    lines.push(`      await filterInput.fill(String(text));`);
    lines.push(`    }`);
    lines.push(`    await this.page.getByRole('button', { name: 'Search' }).last().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async resetSearch() {`);
    lines.push(`    const resetBtn = this.page.getByRole('button', { name: 'Reset' }).first();`);
    lines.push(`    if (await resetBtn.isVisible().catch(() => false)) await resetBtn.click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async openColumnsPanel() {`);
    lines.push(`    await this.page.getByRole('button', { name: 'Columns' }).click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async openRowActionMenu(rowIndex = 0) {`);
    lines.push(`    const row = this.rows.nth(rowIndex);`);
    lines.push(`    await row.getByRole('button').last().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async openRow(name, action = 'View') {`);
    lines.push(`    const row = name ? this.rows.filter({ hasText: name }).first() : this.rows.first();`);
    lines.push(`    await row.getByRole('button').last().click();`);
    lines.push(`    await this.page.getByRole('menuitem', { name: action, exact: true }).click();`);
    lines.push(`  }`);
  } else if (def.type === 'view') {
    lines.push('');
    lines.push(`  async back() {`);
    lines.push(`    await this.page.getByRole('button', { name: 'BACK', exact: true }).click();`);
    lines.push(`  }`);
    for (const p of propEntries) {
      if (p.ctrl.role === 'button' && p.ctrl.name && !/^BACK$/i.test(p.ctrl.name)) {
        const methodName = toCamelCase(p.ctrl.name, 'action');
        lines.push('');
        lines.push(`  async ${methodName}() {`);
        lines.push(`    await this.${p.propName}.click();`);
        lines.push(`  }`);
      }
      if (p.ctrl.role === 'tab' && p.ctrl.name) {
        const methodName = toCamelCase(`open ${p.ctrl.name} tab`, 'openTab');
        lines.push('');
        lines.push(`  async ${methodName}() {`);
        lines.push(`    await this.${p.propName}.click();`);
        lines.push(`  }`);
      }
    }
    if (def.id === 'purchase-payment-view') {
      lines.push('');
      lines.push(`  async getDetailValue(label) {`);
      lines.push(`    const labelEl = this.page.locator('main').getByText(label, { exact: true }).first();`);
      lines.push(`    const container = labelEl.locator('..');`);
      lines.push(`    const text = await container.innerText().catch(() => '');`);
      lines.push(`    const lines = text.split(/\\r?\\n/).map((s) => s.trim()).filter(Boolean);`);
      lines.push(`    return lines.length > 1 ? lines.slice(1).join(' ') : '';`);
      lines.push(`  }`);
      lines.push('');
      lines.push(`  async getAllDetails() {`);
      lines.push(`    const labels = ['Date', 'Company Name', 'Customer Name', 'Account Name', 'Total Amount', 'Used Amount', 'Balance Amount', 'Payment Mode', 'Status', 'Prefix', 'Comments'];`);
      lines.push(`    const details = {};`);
      lines.push(`    for (const lbl of labels) details[lbl] = await this.getDetailValue(lbl);`);
      lines.push(`    return details;`);
      lines.push(`  }`);
    }
  }

  lines.push(`}`);
  lines.push('');
  lines.push(`module.exports = { ${def.className} };`);
  lines.push('');
  return lines.join('\n');
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const generated = [];

  for (const def of SCREEN_DEFS) {
    const jsonPath = path.join(JSON_DIR, `${def.id}.json`);
    const fallbackPath = def.fallbackJsonId ? path.join(JSON_DIR, `${def.fallbackJsonId}.json`) : null;
    let data = null;
    if (fs.existsSync(jsonPath)) {
      data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    } else if (fallbackPath && fs.existsSync(fallbackPath)) {
      data = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    }
    const source = generateClass(def, data);
    const outPath = path.join(OUT_DIR, `${def.className}.js`);
    fs.writeFileSync(outPath, source, 'utf8');
    generated.push(outPath);
  }

  console.log(`Generated ${generated.length} POMs in ${OUT_DIR}`);
}

main();
