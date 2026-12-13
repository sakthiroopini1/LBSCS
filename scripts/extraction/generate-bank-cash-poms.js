const fs = require('fs');
const path = require('path');

const JSON_DIR = path.resolve(__dirname, 'output/json/bank-cash');
const OUT_DIR = path.resolve(__dirname, '../../pages/bank-cash');

const SCREEN_DEFS = [
  // Account
  { id: 'account-list', className: 'AccountListPage', screenName: 'Account List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/account/list/page/1' },
  { id: 'account-add', className: 'AccountAddPage', screenName: 'Account Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/bank-cash/account/1/add' },
  { id: 'account-edit', className: 'AccountEditPage', screenName: 'Account Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/bank-cash/account/1/edit/19' },

  // Account Balance
  { id: 'account-balance-list', className: 'AccountBalanceListPage', screenName: 'Account Balance List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/accountbalance/list/page/1' },

  // Expense
  { id: 'expense-list', className: 'ExpenseListPage', screenName: 'Expense List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/transexpense/list/page/1' },
  { id: 'expense-add', className: 'ExpenseAddPage', screenName: 'Expense Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/transexpense/1/add' },
  { id: 'expense-view', className: 'ExpenseViewPage', screenName: 'Expense View', type: 'view', url: 'https://lbscsv2react.accozen.co.in/v2/#/transexpense/1/view/451' },

  // Journal
  { id: 'journal-list', className: 'JournalListPage', screenName: 'Journal List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/transfer/list/page/1' },
  { id: 'journal-add', className: 'JournalAddPage', screenName: 'Journal Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/transfer/1/add' },
  { id: 'journal-view', className: 'JournalViewPage', screenName: 'Journal View', type: 'view', url: 'https://lbscsv2react.accozen.co.in/v2/#/transfer/1/view/72' },

  // Internal Bank
  { id: 'internal-bank-list', className: 'InternalBankListPage', screenName: 'Internal Bank List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/bank_transfer/list/page/1' },
  { id: 'internal-bank-add', className: 'InternalBankAddPage', screenName: 'Internal Bank Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/bank_transfer/1/add' },
  { id: 'internal-bank-view', className: 'InternalBankViewPage', screenName: 'Internal Bank View', type: 'view', url: 'https://lbscsv2react.accozen.co.in/v2/#/bank_transfer/1/view/68' },

  // Debit Note
  { id: 'debit-note-list', className: 'DebitNoteListPage', screenName: 'Debit Note List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/debitnote/list/page/1' },
  { id: 'debit-note-add', className: 'DebitNoteAddPage', screenName: 'Debit Note Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/debitnote/1/add' },
  { id: 'debit-note-view', className: 'DebitNoteViewPage', screenName: 'Debit Note View', type: 'view', url: 'https://lbscsv2react.accozen.co.in/v2/#/debitnote/1/view/46' },

  // Credit Note
  { id: 'credit-note-list', className: 'CreditNoteListPage', screenName: 'Credit Note List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/creditnote/list/page/1' },
  { id: 'credit-note-add', className: 'CreditNoteAddPage', screenName: 'Credit Note Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/creditnote/1/add' },
  { id: 'credit-note-view', className: 'CreditNoteViewPage', screenName: 'Credit Note View', type: 'view', url: 'https://lbscsv2react.accozen.co.in/v2/#/creditnote/1/view/149' },

  // Chart of Accounts (CoA)
  { id: 'coa-list', className: 'CoaListPage', screenName: 'CoA List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/generalledger/list/page/1' },
  { id: 'coa-add', className: 'CoaAddPage', screenName: 'CoA Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/generalledger/1/add' },
];

function esc(str) {
  return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function toCamelCase(raw, fallback = 'control') {
  const cleaned = String(raw || '')
    .replace(/\*/g, '')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim();
  if (!cleaned) return fallback;
  const parts = cleaned.split(/\s+/);
  let out = parts
    .map((p, idx) => (idx === 0 ? p.toLowerCase() : p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()))
    .join('');
  if (/^\d/.test(out)) out = `field${out}`;
  return out || fallback;
}

function suffixForRole(role) {
  switch (role) {
    case 'button':
      return 'Button';
    case 'link':
      return 'Link';
    case 'combobox':
      return 'Select';
    case 'checkbox':
      return 'Checkbox';
    case 'radio':
      return 'Radio';
    case 'switch':
      return 'Switch';
    case 'tab':
      return 'Tab';
    case 'spinbutton':
    case 'textbox':
    case 'file':
      return 'Input';
    default:
      return '';
  }
}

function inferUnnamedControlLabel(ctrl) {
  if (ctrl.role === 'combobox') {
    const def = (ctrl.defaultValue || '').trim();
    if (/^(INR|USD|EUR|GBP)$/i.test(def)) {
      if (ctrl.nearestHeading) return `${ctrl.nearestHeading} Currency`;
      return 'Currency';
    }
    if (/Payment Method|Select Payment/i.test(def)) return 'Payment Mode';
    if (/Select Cost Center|Sivakasi|Chennai|Main Branch/i.test(def)) return 'Cost Center';
    if (/Choose An Account/i.test(def)) return 'Paid Through';
    if (/^--None--$/i.test(def)) return 'Prefix';
    if (ctrl.nearestHeading) return ctrl.nearestHeading;
    return 'Dropdown';
  }
  if (ctrl.nearestHeading) return ctrl.nearestHeading;
  return ctrl.role || 'control';
}

function derivePropertyName(ctrl, usedNames) {
  let baseRaw =
    ctrl.name ||
    ctrl.labelText ||
    ctrl.placeholder ||
    inferUnnamedControlLabel(ctrl) ||
    ctrl.columnHeader ||
    ctrl.stableId ||
    ctrl.role ||
    'control';
  if (ctrl.role === 'button' && /^Choose date/i.test(baseRaw)) {
    baseRaw = 'Choose Date';
  }
  let base = toCamelCase(baseRaw, 'control');
  const suffix = suffixForRole(ctrl.role);
  if (suffix && !base.toLowerCase().endsWith(suffix.toLowerCase())) {
    base += suffix;
  }
  let candidate = base;
  let n = 2;
  while (usedNames.has(candidate)) {
    candidate = `${base}${n++}`;
  }
  usedNames.add(candidate);
  return candidate;
}

function buildLocatorExpr(ctrl, unnamedCounters) {
  if (ctrl.role === 'button' && /^Choose date/i.test(ctrl.name || '')) {
    if (ctrl.groupLabel) {
      return `page.getByRole('group', { name: '${esc(ctrl.groupLabel)}' }).getByRole('button', { name: /^Choose date/i })`;
    }
    return `page.getByRole('button', { name: /^Choose date/i })`;
  }
  if (ctrl.groupLabel && ctrl.name) {
    return `page.getByRole('group', { name: '${esc(ctrl.groupLabel)}' }).getByRole('${ctrl.role}', { name: '${esc(ctrl.name)}' })`;
  }
  if (ctrl.inTable && ctrl.unlabelledCell && ctrl.columnHeader && typeof ctrl.colIndex === 'number') {
    return ctrl.role === 'combobox'
      ? `this.tableCell(0, ${ctrl.colIndex}, 'combobox') /* ${ctrl.columnHeader} */`
      : `this.tableCell(0, ${ctrl.colIndex}, 'input') /* ${ctrl.columnHeader} */`;
  }
  // Priority 1: getByRole with name
  if (ctrl.role && ctrl.name && ctrl.role !== 'file') {
    return `page.getByRole('${ctrl.role}', { name: '${esc(ctrl.name)}' })`;
  }
  // Priority 2: getByLabel
  if (ctrl.labelText) {
    return `page.getByLabel('${esc(ctrl.labelText)}')`;
  }
  // Priority 3: getByPlaceholder
  if (ctrl.placeholder) {
    return `page.getByPlaceholder('${esc(ctrl.placeholder)}')`;
  }
  // Priority 4: getByTestId
  if (ctrl.testId) {
    return `page.getByTestId('${esc(ctrl.testId)}')`;
  }
  // Priority 5: stable CSS (never auto-generated css-* or indexed XPath)
  if (ctrl.stableId) {
    return `page.locator('#${esc(ctrl.stableId)}')`;
  }
  if (ctrl.stableNameAttr) {
    return `page.locator('${ctrl.tag}[name="${esc(ctrl.stableNameAttr)}"]')`;
  }
  if (ctrl.role === 'combobox') {
    if (ctrl.tag === 'input') {
      const idx = unnamedCounters.inputCombo++;
      return `page.locator('main input[role="combobox"]').nth(${idx})`;
    }
    const idx = unnamedCounters.divCombo++;
    return `page.locator('main div[role="combobox"]').nth(${idx})`;
  }
  if (ctrl.role === 'spinbutton' && ctrl.tag === 'input') {
    const idx = unnamedCounters.unnamedSpin++;
    return `page.locator('main input[type="number"]:not([placeholder])').nth(${idx})`;
  }
  if (ctrl.role === 'file' || ctrl.inputType === 'file') {
    return `page.locator('input[type="file"]')`;
  }
  return `page.locator('main ${ctrl.tag || '*'}').first()`;
}

function generateClass(def, data) {
  const allControls = data?.dom?.interactiveControls || [];
  let controls = allControls;

  if (def.type === 'list') {
    // Keep top toolbar & pagination-safe named buttons, omit per-row unnamed icon buttons & page number buttons
    controls = allControls.filter((c) => {
      if (c.inTable) return false;
      if (c.role === 'button' && !c.name) return false;
      if (c.role === 'button' && /^(page \d+|Go to page \d+)$/i.test(c.name || '')) return false;
      if (c.role === 'combobox' && !c.name && c.defaultValue === '50') return false;
      return !!(c.name || c.labelText || c.placeholder || c.testId || c.stableId);
    });
  } else {
    controls = allControls.filter(
      (c) =>
        c.name ||
        c.labelText ||
        c.placeholder ||
        c.testId ||
        c.stableId ||
        c.stableNameAttr ||
        c.columnHeader ||
        c.role === 'combobox' ||
        c.role === 'spinbutton' ||
        c.role === 'file'
    );
  }

  const usedNames = new Set([
    'page',
    'url',
    'heading',
    'toastAlert',
    'inlineErrorMessages',
    'rows',
    'filterPopover',
    'pageSizeSelect',
  ]);
  const unnamedCounters = { divCombo: 0, inputCombo: 0, unnamedSpin: 0 };
  const propEntries = [];

  for (const ctrl of controls) {
    const propName = derivePropertyName(ctrl, usedNames);
    const expr = buildLocatorExpr(ctrl, unnamedCounters);
    propEntries.push({ propName, expr, ctrl });
  }

  const actualHeading = data?.dom?.headings?.[0]?.text || def.screenName;
  const hasTable = (data?.dom?.tableHeaders || []).length > 0;
  const hasPrint = allControls.some((c) => c.role === 'button' && /^PRINT$/i.test(c.name || ''));
  const hasSaveAndAddNew = allControls.some((c) => c.role === 'button' && /^SAVE & ADD NEW$/i.test(c.name || ''));
  const filterControls = data?.listExtras?.filterPopoverControls || [];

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
  lines.push(`    /** @readonly */ this.page = page;`);
  lines.push(`    /** @readonly */ this.url = '${esc(def.url)}';`);
  lines.push(`    /** @readonly */ this.heading = page.getByRole('heading', { name: /${esc(actualHeading)}/i }).first();`);
  lines.push(`    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');`);
  lines.push(`    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');`);

  for (const p of propEntries) {
    lines.push(`    /** @readonly */ this.${p.propName} = ${p.expr};`);
  }

  if (def.type === 'list') {
    lines.push(`    /** @readonly */ this.rows = page.locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton), tbody tr');`);
    lines.push(`    /** @readonly */ this.filterPopover = page.locator('#filter-popover, .MuiPopover-paper').first();`);
    lines.push(`    /** @readonly */ this.pageSizeSelect = page.locator('main div[role="combobox"]').last();`);
  }

  lines.push(`  }`);
  lines.push('');

  lines.push(`  async goto() {`);
  lines.push(`    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });`);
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
  lines.push('');
  lines.push(`  async getFieldError(fieldLabel) {`);
  lines.push(`    const fc = this.page.locator('.MuiFormControl-root').filter({ hasText: fieldLabel }).first();`);
  lines.push(`    return fc.locator('.MuiFormHelperText-root.Mui-error').innerText().then((t) => t.trim()).catch(() => '');`);
  lines.push(`  }`);

  if (hasTable && (def.type === 'add' || def.type === 'edit')) {
    lines.push('');
    lines.push(`  tableCell(rowIndex, colIndex, kind = 'input') {`);
    lines.push(`    const cell = this.page.locator('tbody tr').nth(rowIndex).locator('td').nth(colIndex);`);
    lines.push(`    return kind === 'combobox' ? cell.getByRole('combobox').first() : cell.locator('input').last();`);
    lines.push(`  }`);
  }

  if (def.type === 'add' || def.type === 'edit') {
    lines.push('');
    lines.push(`  /**`);
    lines.push(`   * Fill form fields by key matching property name.`);
    lines.push(`   * @param {Record<string, any>} data`);
    lines.push(`   */`);
    lines.push(`  async fillForm(data) {`);
    lines.push(`    for (const [key, value] of Object.entries(data || {})) {`);
    lines.push(`      if (value === undefined || value === null || !this[key]) continue;`);
    lines.push(`      const locator = this[key];`);
    lines.push(`      const role = await locator.getAttribute('role').catch(() => '');`);
    lines.push(`      const type = await locator.getAttribute('type').catch(() => '');`);
    lines.push(`      if (role === 'combobox') {`);
    lines.push(`        await locator.click();`);
    lines.push(`        await this.page.getByRole('option', { name: String(value) }).first().click();`);
    lines.push(`      } else if (type === 'checkbox' || type === 'radio') {`);
    lines.push(`        if (value) await locator.check();`);
    lines.push(`        else await locator.uncheck();`);
    lines.push(`      } else if (type === 'file') {`);
    lines.push(`        await locator.setInputFiles(value);`);
    lines.push(`      } else {`);
    lines.push(`        await locator.fill(String(value));`);
    lines.push(`      }`);
    lines.push(`    }`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async save() {`);
    lines.push(`    await this.page.getByRole('button', { name: /^(SAVE|Save|SUBMIT|Submit)$/i }).first().click();`);
    lines.push(`  }`);
    if (hasSaveAndAddNew) {
      lines.push('');
      lines.push(`  async saveAndAddNew() {`);
      lines.push(`    await this.page.getByRole('button', { name: /^SAVE & ADD NEW$/i }).first().click();`);
      lines.push(`  }`);
    }
    lines.push('');
    lines.push(`  async reset() {`);
    lines.push(`    await this.page.getByRole('button', { name: /^(RESET|Reset|CLEAR|Clear)$/i }).first().click();`);
    lines.push(`  }`);
  }

  if (def.type === 'list') {
    const firstFilterText = filterControls.find((c) => c.role === 'textbox' && c.name);
    lines.push('');
    lines.push(`  async openFilter() {`);
    lines.push(`    await this.page.locator('main').getByRole('button', { name: /Search/i }).first().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async search(text) {`);
    lines.push(`    await this.openFilter();`);
    if (firstFilterText) {
      lines.push(`    const input = this.filterPopover.getByRole('textbox', { name: '${esc(firstFilterText.name)}' }).first();`);
    } else {
      lines.push(`    const input = this.filterPopover.locator('input[type="text"], input[role="combobox"]').first();`);
    }
    lines.push(`    await input.fill(String(text));`);
    lines.push(`    await this.filterPopover.getByRole('button', { name: /Search/i }).first().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async resetFilters() {`);
    lines.push(`    await this.openFilter();`);
    lines.push(`    await this.filterPopover.getByRole('button', { name: /Reset/i }).first().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async openAdd() {`);
    lines.push(`    await this.page.getByRole('button', { name: /\\+ Add New/i }).first().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async openRow(name) {`);
    lines.push(`    await this.rows.filter({ hasText: name }).first().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async openRowAction(name, actionName) {`);
    lines.push(`    const row = this.rows.filter({ hasText: name }).first();`);
    lines.push(`    await row.locator('button').first().click();`);
    lines.push(`    await this.page.getByRole('menuitem', { name: actionName }).first().click();`);
    lines.push(`  }`);
    lines.push('');
    lines.push(`  async getRowCount() {`);
    lines.push(`    return this.rows.count();`);
    lines.push(`  }`);
  }

  if (def.type === 'view') {
    lines.push('');
    lines.push(`  /**`);
    lines.push(`   * Read a displayed field value on this read-only view screen by its label text.`);
    lines.push(`   * @param {string} label`);
    lines.push(`   */`);
    lines.push(`  async getDetailValue(label) {`);
    lines.push(`    const text = await this.page.locator('main').innerText().catch(() => '');`);
    lines.push(`    const lines = text.split('\\n').map((s) => s.trim()).filter(Boolean);`);
    lines.push(`    const idx = lines.findIndex((line) => line.toLowerCase() === String(label).toLowerCase());`);
    lines.push(`    return idx >= 0 && idx + 1 < lines.length ? lines[idx + 1] : '';`);
    lines.push(`  }`);
    if (hasPrint) {
      lines.push('');
      lines.push(`  async print() {`);
      lines.push(`    await this.page.getByRole('button', { name: /^PRINT$/i }).first().click();`);
      lines.push(`  }`);
    }
  }

  lines.push('');
  lines.push(`  async back() {`);
  lines.push(`    await this.page.getByRole('button', { name: /^(BACK|Back)$/i }).first().click();`);
  lines.push(`  }`);
  lines.push(`}`);
  lines.push('');
  lines.push(`module.exports = { ${def.className} };`);
  lines.push('');

  return lines.join('\n');
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let generated = 0;

  for (const def of SCREEN_DEFS) {
    const jsonPath = path.join(JSON_DIR, `${def.id}.json`);
    const data = fs.existsSync(jsonPath) ? JSON.parse(fs.readFileSync(jsonPath, 'utf8')) : null;
    const code = generateClass(def, data);
    const outPath = path.join(OUT_DIR, `${def.className}.js`);
    fs.writeFileSync(outPath, code);
    generated++;
    console.log(`Generated ${def.className}.js (${data ? `${data.dom?.interactiveControls?.length || 0} controls` : 'stub'})`);
  }

  console.log(`\nDone: ${generated} POM files generated in ${OUT_DIR}`);
}

main();
