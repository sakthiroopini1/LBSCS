const fs = require('fs');
const path = require('path');

const JSON_DIR = path.resolve(__dirname, 'output/json/product-service');
const OUT_DIR = path.resolve(__dirname, '../../pages/product-service');

const SCREEN_DEFS = [
  // Products
  { id: 'products-add', className: 'ProductsAddPage', screenName: 'Products Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add' },
  { id: 'products-edit', className: 'ProductsEditPage', screenName: 'Products Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/edit/54' },
  { id: 'products-view', className: 'ProductsViewPage', screenName: 'Products View', type: 'view', url: 'https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30' },
  { id: 'products-list', className: 'ProductsListPage', screenName: 'Products List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/product/list/page/1' },

  // Services
  { id: 'services-add', className: 'ServicesAddPage', screenName: 'Services Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/service/1/add' },
  { id: 'services-edit', className: 'ServicesEditPage', screenName: 'Services Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/service/1/edit/55' },
  { id: 'services-list', className: 'ServicesListPage', screenName: 'Services List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/service/list/page/1' },

  // UOM
  { id: 'uom-list', className: 'UomListPage', screenName: 'UOM List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/uom/list/page/1' },
  { id: 'uom-add', className: 'UomAddPage', screenName: 'UOM Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/uom/1/add' },
  { id: 'uom-edit', className: 'UomEditPage', screenName: 'UOM Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/uom/1/edit/20' },

  // Bundle Configuration
  { id: 'bundle-config-add', className: 'BundleConfigAddPage', screenName: 'Bundle Configuration Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/bundleconfig/1/add' },
  { id: 'bundle-config-edit', className: 'BundleConfigEditPage', screenName: 'Bundle Configuration Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/bundleconfig/1/edit/7' },
  { id: 'bundle-config-list', className: 'BundleConfigListPage', screenName: 'Bundle Configuration List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/bundleconfig/list/page/1' },

  // HSN Code
  { id: 'hsn-code-add', className: 'HsnCodeAddPage', screenName: 'HSN Code Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/setting/hsncode/1/add' },
  { id: 'hsn-code-edit', className: 'HsnCodeEditPage', screenName: 'HSN Code Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/setting/hsncode/1/edit/4' },
  { id: 'hsn-code-list', className: 'HsnCodeListPage', screenName: 'HSN Code List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1' },

  // Tax Group
  { id: 'tax-group-add', className: 'TaxGroupAddPage', screenName: 'Tax Group Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/setting/taxgroup/1/add' },
  { id: 'tax-group-edit', className: 'TaxGroupEditPage', screenName: 'Tax Group Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/setting/taxgroup/1/edit/4' },
  { id: 'tax-group-list', className: 'TaxGroupListPage', screenName: 'Tax Group List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/taxgroup/list/page/1' },

  // Tax
  { id: 'tax-add', className: 'TaxAddPage', screenName: 'Tax Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/setting/tax/1/add' },
  { id: 'tax-edit', className: 'TaxEditPage', screenName: 'Tax Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/setting/tax/1/edit/7' },
  { id: 'tax-list', className: 'TaxListPage', screenName: 'Tax List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/tax/list/page/1' },

  // Category
  { id: 'category-add', className: 'CategoryAddPage', screenName: 'Category Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/category/1/add' },
  { id: 'category-edit', className: 'CategoryEditPage', screenName: 'Category Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/category/1/edit/16' },
  { id: 'category-list', className: 'CategoryListPage', screenName: 'Category List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/category/list/page/1' },

  // Delivery Challan
  { id: 'delivery-challan-add', className: 'DeliveryChallanAddPage', screenName: 'Delivery Challan Add', type: 'add', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/add' },
  { id: 'delivery-challan-edit', className: 'DeliveryChallanEditPage', screenName: 'Delivery Challan Edit', type: 'edit', url: 'https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/edit/7' },
  { id: 'delivery-challan-list', className: 'DeliveryChallanListPage', screenName: 'Delivery Challan List', type: 'list', url: 'https://lbscsv2react.accozen.co.in/v2/#/deliverychallan/list/page/1' },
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

function derivePropertyName(ctrl, usedNames) {
  const baseRaw = ctrl.name || ctrl.labelText || ctrl.nearestHeading || ctrl.placeholder || ctrl.columnHeader || ctrl.stableId || ctrl.role || 'control';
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

function buildLocatorExpr(ctrl) {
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
  if (ctrl.role && ctrl.name && ctrl.role !== 'file') {
    return `page.getByRole('${ctrl.role}', { name: '${esc(ctrl.name)}' })`;
  }
  if (ctrl.labelText) {
    return `page.getByLabel('${esc(ctrl.labelText)}')`;
  }
  if (ctrl.placeholder) {
    return `page.getByPlaceholder('${esc(ctrl.placeholder)}')`;
  }
  if (ctrl.testId) {
    return `page.getByTestId('${esc(ctrl.testId)}')`;
  }
  if (ctrl.stableId) {
    return `page.locator('#${esc(ctrl.stableId)}')`;
  }
  if (ctrl.role === 'combobox' && ctrl.nearestHeading) {
    return `page.locator('div').filter({ has: page.getByRole('heading', { name: '${esc(ctrl.nearestHeading)}', exact: true }) }).last().getByRole('combobox').first()`;
  }
  if (ctrl.role === 'file' || ctrl.inputType === 'file') {
    return `page.locator('input[type="file"]')`;
  }
  if (ctrl.locatorHint && !ctrl.locatorHint.includes('xpath') && !/:r\w+:|css-/.test(ctrl.locatorHint)) {
    return ctrl.locatorHint;
  }
  return `page.locator('${ctrl.tag || '*'}')`;
}

function generateClass(def, data) {
  const controls = (data?.dom?.interactiveControls || []).filter(
    (c) => c.name || c.labelText || c.placeholder || c.testId || c.stableId || c.columnHeader || c.role === 'file'
  );

  const usedNames = new Set(['page', 'url', 'heading', 'toastAlert', 'inlineErrorMessages']);
  const propEntries = [];
  const formFields = [];

  for (const ctrl of controls) {
    const propName = derivePropertyName(ctrl, usedNames);
    const expr = buildLocatorExpr(ctrl);
    propEntries.push({ propName, expr, ctrl });
    if (['textbox', 'spinbutton', 'combobox', 'checkbox', 'radio', 'switch', 'file'].includes(ctrl.role) && !ctrl.inTable) {
      formFields.push({ propName, ctrl });
    }
  }

  const hasTable = (data?.dom?.tableHeaders || []).length > 0;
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
  lines.push(`    /** @readonly */ this.heading = page.getByRole('heading', { name: /${esc(def.screenName)}/i }).first();`);
  lines.push(`    /** @readonly */ this.toastAlert = page.locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root');`);
  lines.push(`    /** @readonly */ this.inlineErrorMessages = page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error p');`);

  for (const p of propEntries) {
    lines.push(`    /** @readonly */ this.${p.propName} = ${p.expr};`);
  }

  if (def.type === 'list') {
    lines.push(`    /** @readonly */ this.rows = page.locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton), tbody tr');`);
    lines.push(`    /** @readonly */ this.searchInput = page.locator('main input[type="search"], main input[placeholder*="Search" i]').first();`);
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
    lines.push(`   * Fill form fields by key matching property name (e.g. { productNameInput: 'Item A' }).`);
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
    lines.push('');
    lines.push(`  async reset() {`);
    lines.push(`    await this.page.getByRole('button', { name: /^(RESET|Reset|CLEAR|Clear)$/i }).first().click();`);
    lines.push(`  }`);
  }

  if (def.type === 'list') {
    lines.push('');
    lines.push(`  async search(text) {`);
    lines.push(`    await this.searchInput.fill(String(text));`);
    lines.push(`    await this.searchInput.press('Enter').catch(() => {});`);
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
    console.log(`Generated ${outPath} (${data ? `${data.dom?.interactiveControls?.length || 0} controls` : 'stub - no JSON yet'})`);
  }

  console.log(`\nDone: ${generated} POM files generated in ${OUT_DIR}`);
}

main();
