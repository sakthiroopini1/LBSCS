const path = require('path');
const XLSX = require('xlsx');

const OUT_PATH = path.resolve(__dirname, '../../docs/testcases/Product_Module_TestCases.xlsx');

const HEADERS = [
  'TC_ID',
  'Screen',
  'Scenario',
  'Test Type (Positive/Negative/Edge)',
  'Preconditions',
  'Steps',
  'Test Data',
  'Expected Result',
  'Priority',
  'Automatable (Y/N)',
];

const rows = [];
const counters = {};

function addTC(screen, prefix, scenario, testType, preconditions, steps, testData, expectedResult, priority = 'Medium', automatable = 'Y') {
  counters[prefix] = (counters[prefix] || 0) + 1;
  const id = `${prefix}_${String(counters[prefix]).padStart(3, '0')}`;
  rows.push({
    TC_ID: id,
    Screen: screen,
    Scenario: scenario,
    'Test Type (Positive/Negative/Edge)': testType,
    Preconditions: preconditions,
    Steps: steps,
    'Test Data': testData,
    'Expected Result': expectedResult,
    Priority: priority,
    'Automatable (Y/N)': automatable,
  });
}

function addTextFieldCases(screen, prefix, field, { required = false, valid = 'SampleValue', numericOnly = false, decimalAllowed = false } = {}) {
  const pre = `User is authenticated and on ${screen}`;
  // Positive
  addTC(
    screen,
    prefix,
    `${field} - Valid input`,
    'Positive',
    pre,
    `1. Locate "${field}"\n2. Enter valid value matching caption`,
    valid,
    `"${field}" accepts "${valid}" cleanly`,
    required ? 'High' : 'Medium',
    'Y'
  );
  // Negative
  if (numericOnly) {
    addTC(
      screen,
      prefix,
      `${field} - Caption relevance: alphabets/special chars rejected`,
      'Negative',
      pre,
      `1. Locate "${field}"\n2. Attempt to enter alphabets or special characters`,
      'abc!@#',
      `"${field}" rejects non-numeric input or prevents saving invalid format`,
      'High',
      'Y'
    );
    addTC(
      screen,
      prefix,
      `${field} - Negative number rejected`,
      'Negative',
      pre,
      `1. Locate "${field}"\n2. Enter negative value "-5"`,
      '-5',
      `"${field}" should reject negative value (Note: Delivery Challan Qty currently accepts -5 as a Known System Bug)`,
      'High',
      'Y'
    );
  } else if (required) {
    addTC(
      screen,
      prefix,
      `${field} - Required field left empty on SAVE`,
      'Negative',
      pre,
      `1. Leave "${field}" empty\n2. Click SAVE`,
      '(empty)',
      `Field is marked aria-invalid="true" and form does not submit (Known Bug: no inline/toast error text)`,
      'High',
      'Y'
    );
  } else {
    addTC(
      screen,
      prefix,
      `${field} - Invalid/unexpected format check`,
      'Negative',
      pre,
      `1. Locate "${field}"\n2. Enter whitespace-only value`,
      '   ',
      `Whitespace-only input is trimmed or rejected if not meaningful`,
      'Low',
      'Y'
    );
  }
  // Edge
  if (numericOnly) {
    addTC(
      screen,
      prefix,
      `${field} - Boundary zero / decimal value`,
      'Edge',
      pre,
      `1. Locate "${field}"\n2. Enter boundary value`,
      decimalAllowed ? '0.01 / 999999.99' : '0 / 999999',
      `"${field}" handles boundary value without UI/rounding crash`,
      'Low',
      'Y'
    );
  } else {
    addTC(
      screen,
      prefix,
      `${field} - Leading/trailing spaces, special chars, and long text (no length rule)`,
      'Edge',
      pre,
      `1. Locate "${field}"\n2. Enter value with leading/trailing spaces, special chars, and >100 chars`,
      '  Prod_@#$_LongName_1234567890... (120 chars)  ',
      `Accepted without arbitrary length-limit error (no length rule); leading/trailing spaces handled cleanly`,
      'Low',
      'Y'
    );
  }
}

function addDropdownCases(screen, prefix, field, { required = false, validOption = 'Option 1', isMasterDependent = false, masterName = '' } = {}) {
  const pre = `User is authenticated and on ${screen}`;
  addTC(
    screen,
    prefix,
    `${field} - Select valid option`,
    'Positive',
    pre,
    `1. Open "${field}" dropdown\n2. Select "${validOption}"`,
    validOption,
    `"${field}" displays "${validOption}" as selected`,
    required ? 'High' : 'Medium',
    'Y'
  );
  if (isMasterDependent) {
    addTC(
      screen,
      prefix,
      `${field} - Dependency flow from ${masterName}`,
      'Positive',
      `New record created in ${masterName}`,
      `1. Create new record in ${masterName}\n2. Navigate to ${screen}\n3. Open "${field}" dropdown`,
      `Newly created ${masterName} record`,
      `Newly created ${masterName} record appears in "${field}" dropdown`,
      'High',
      'Y'
    );
  }
  addTC(
    screen,
    prefix,
    `${field} - ${required ? 'Unselected on SAVE' : 'Search non-existent option'}`,
    'Negative',
    pre,
    required ? `1. Leave "${field}" unselected\n2. Click SAVE` : `1. Open "${field}"\n2. Search "ZZZ_NO_MATCH"`,
    required ? '(unselected)' : 'ZZZ_NO_MATCH',
    required
      ? `"${field}" marked aria-invalid="true" on SAVE (Known Bug: Cost Center* on Delivery Challan misses validation)`
      : `No matching options displayed`,
    required ? 'High' : 'Low',
    'Y'
  );
  addTC(
    screen,
    prefix,
    `${field} - Duplicate / whitespace search in dropdown`,
    'Edge',
    pre,
    `1. Open "${field}"\n2. Filter with leading/trailing spaces`,
    `  ${validOption}  `,
    `Dropdown handles whitespace filter or lists options cleanly`,
    'Low',
    'Y'
  );
}

function addListCases(screen, prefix, expectedCols, moduleLabel) {
  const pre = `User is authenticated and on ${screen}`;
  addTC(screen, prefix, `${moduleLabel} List - Columns, Search, Filter, + Add, Pagination visible`, 'Positive', pre, '1. Open list page\n2. Inspect table headers and toolbar controls', expectedCols, 'All expected columns, toolbar buttons, and pagination render', 'High', 'Y');
  addTC(screen, prefix, `${moduleLabel} List - Search existing record`, 'Positive', `At least one ${moduleLabel} exists`, '1. Enter existing name in Search\n2. Press Enter', 'Existing record name', 'Matching row(s) displayed in table', 'High', 'Y');
  addTC(screen, prefix, `${moduleLabel} List - Sort by column header`, 'Positive', 'Multiple rows exist', '1. Click sortable column header\n2. Click again to reverse', 'Column header click', 'Rows re-order ascending/descending', 'Medium', 'Y');
  addTC(screen, prefix, `${moduleLabel} List - Row action Edit / View / Delete`, 'Positive', 'At least one row exists', '1. Open row action menu\n2. Verify Edit / Delete (and View if applicable)', 'Row 1 action menu', 'Expected action menu items are visible and navigate/trigger cleanly', 'High', 'Y');
  addTC(screen, prefix, `${moduleLabel} List - Pagination navigation`, 'Positive', 'More records than page size', '1. Click Next Page / change Rows per page', 'Page 2 / 25 rows', 'Table updates to show requested page/size', 'Medium', 'Y');
  addTC(screen, prefix, `${moduleLabel} List - Search non-existent record`, 'Negative', pre, '1. Search "ZZZ_NON_EXISTENT_999"\n2. Press Enter', 'ZZZ_NON_EXISTENT_999', 'Zero matching rows shown (empty state)', 'Medium', 'Y');
  addTC(screen, prefix, `${moduleLabel} List - Search with special characters & spaces`, 'Edge', pre, '1. Search "  !@#$%  "', '  !@#$%  ', 'No crash or unhandled error; empty or matching escaped results', 'Low', 'Y');
}

function addEditCases(screen, prefix, moduleLabel, extraChecks = []) {
  const pre = `Existing ${moduleLabel} record exists`;
  addTC(screen, prefix, `${moduleLabel} Edit - Saved values load accurately`, 'Positive', pre, `1. Open ${screen} for existing record\n2. Inspect populated fields`, 'Existing record ID', 'All previously saved values load into respective fields', 'High', 'Y');
  addTC(screen, prefix, `${moduleLabel} Edit - Update and persist after reload`, 'Positive', pre, `1. Modify editable field(s)\n2. Click SAVE\n3. Reload Edit page`, 'Updated field value', 'Updated values persist after page reload', 'High', 'Y');
  for (const chk of extraChecks) {
    addTC(screen, prefix, chk.scenario, chk.type, pre, chk.steps, chk.data, chk.expected, chk.priority || 'High', 'Y');
  }
  addTC(screen, prefix, `${moduleLabel} Edit - Clear required field / invalid numeric input`, 'Negative', pre, `1. Clear a required field or enter "-5" in numeric field\n2. Click SAVE`, '(empty) / -5', 'Form prevents invalid save and marks invalid field', 'Medium', 'Y');
  addTC(screen, prefix, `${moduleLabel} Edit - Edit with leading/trailing spaces`, 'Edge', pre, `1. Update text field with "  EditedName  "\n2. Click SAVE and reload`, '  EditedName  ', 'Value saves cleanly without UI breakage', 'Low', 'Y');
}

// 1. PRODUCTS (Add, Edit, View, List)
const P_ADD = 'Products Add';
addTC(P_ADD, 'PRD_ADD', 'Empty SAVE validation (Known Bug: silent fail without inline/toast text)', 'Negative', 'On Products Add with empty form', '1. Leave all fields empty\n2. Click SAVE', 'None', '7 required fields marked aria-invalid="true"; no inline/toast text (Known Bug)', 'High', 'Y');
addTextFieldCases(P_ADD, 'PRD_ADD', 'Enter the Name', { required: true, valid: 'Auto Spare Bolt' });
addTextFieldCases(P_ADD, 'PRD_ADD', 'Enter the SKU', { required: true, valid: 'SKU-BOLT-001' });
addDropdownCases(P_ADD, 'PRD_ADD', 'UOM*', { required: true, validOption: 'Kg', isMasterDependent: true, masterName: 'UOM' });
addDropdownCases(P_ADD, 'PRD_ADD', 'Category', { required: false, validOption: 'Spare Parts', isMasterDependent: true, masterName: 'Category' });
addDropdownCases(P_ADD, 'PRD_ADD', 'Select Supplier', { required: false, validOption: 'Supplier 1' });
addDropdownCases(P_ADD, 'PRD_ADD', 'Tax Preference*', { required: true, validOption: 'Taxable' });
addTC(P_ADD, 'PRD_ADD', 'Tax Preference* - Enabled "Select" option (Known Bug)', 'Negative', 'On Products Add', '1. Open Tax Preference*\n2. Inspect "Select" option', 'Select', 'Enabled "Select" option appears alongside disabled "Select Tax Preference" (Known Bug)', 'Medium', 'Y');
addTC(P_ADD, 'PRD_ADD', 'Tax Preference* = Taxable reveals Tax* from Tax Group', 'Positive', 'Tax Group exists', '1. Select Tax Preference* = Taxable\n2. Inspect Tax* dropdown', 'Taxable', 'Tax* dropdown becomes visible and lists options from Tax Group master', 'High', 'Y');
addTC(P_ADD, 'PRD_ADD', 'Tax Preference* = Non Taxable reveals Exemption Reason textarea', 'Positive', 'On Products Add', '1. Select Tax Preference* = Non Taxable', 'Non Taxable', 'Mandatory Exemption Reason textarea appears', 'High', 'Y');
addTC(P_ADD, 'PRD_ADD', 'Tax Preference* = Out of Scope / Non-GST Supply hides Tax* & Exemption Reason', 'Positive', 'On Products Add', '1. Select Out of Scope or Non-GST Supply', 'Out of Scope / Non-GST Supply', 'Tax* and Exemption Reason are not required/shown', 'Medium', 'Y');
addDropdownCases(P_ADD, 'PRD_ADD', 'Select HSN Code', { required: true, validOption: '8708', isMasterDependent: true, masterName: 'HSN Code' });
addDropdownCases(P_ADD, 'PRD_ADD', 'Select Sales Account', { required: true, validOption: 'Sales A/C' });
addDropdownCases(P_ADD, 'PRD_ADD', 'Select Purchase Account', { required: true, validOption: 'Purchase A/C' });
addTextFieldCases(P_ADD, 'PRD_ADD', 'Enter the MRP', { required: false, valid: '200.00', numericOnly: true, decimalAllowed: true });
addTextFieldCases(P_ADD, 'PRD_ADD', 'Purchase Price(Without Tax Amount)', { required: true, valid: '100.00', numericOnly: true, decimalAllowed: true });
addTextFieldCases(P_ADD, 'PRD_ADD', 'Price(Without Tax Amount)', { required: true, valid: '150.00', numericOnly: true, decimalAllowed: true });
addTextFieldCases(P_ADD, 'PRD_ADD', 'Enter Margin Percentage', { required: false, valid: '50', numericOnly: true, decimalAllowed: true });
addTC(P_ADD, 'PRD_ADD', 'Price & Margin auto-calculation (Purchase + Sales -> Margin, Purchase + Margin -> Sales)', 'Positive', 'On Products Add', '1. Enter Purchase Price = 100 and Price(Without Tax Amount) = 150\n2. Blur and verify Margin %\n3. Update Margin % = 25 and verify Price(Without Tax Amount) updates', '100, 150 -> 50% | 100, 25% -> 125', 'Margin % and Price(Without Tax Amount) auto-calculate and overwrite vice-versa', 'High', 'Y');
addTC(P_ADD, 'PRD_ADD', 'Track Stock checkbox reveals Opening Stock & Min Stock (Known Bug: required=false)', 'Positive', 'On Products Add', '1. Check Track Stock checkbox\n2. Inspect Opening Stock and Min Stock spinbuttons', 'Checked', 'Opening Stock and Min Stock spinbuttons appear (Known Bug: DOM required=false)', 'High', 'Y');
addTextFieldCases(P_ADD, 'PRD_ADD', 'Opening Stock', { required: true, valid: '10', numericOnly: true });
addTextFieldCases(P_ADD, 'PRD_ADD', 'Min Stock', { required: true, valid: '2', numericOnly: true });
addTextFieldCases(P_ADD, 'PRD_ADD', 'Enter the Description', { required: false, valid: 'Product description text' });
addTC(P_ADD, 'PRD_ADD', 'Duplicate Product Name / SKU check', 'Negative', 'Product already exists', '1. Enter existing Product Name & SKU\n2. Fill other required fields and SAVE', 'Existing Name / SKU', 'Verify system duplicate handling (see pending_rules.md)', 'Medium', 'N');

addEditCases('Products Edit', 'PRD_EDT', 'Products', [
  { scenario: 'Products Edit - Levels (Wholesale & Retail) optional pricing', type: 'Positive', steps: '1. Select Wholesale or Retail level\n2. Enter price or leave empty\n3. Save', data: 'Wholesale: 120 / Retail: 150', expected: 'Wholesale and Retail levels are optional and save cleanly' },
  { scenario: 'Products Edit - Opening Stock intentionally hidden on Edit', type: 'Positive', steps: '1. Inspect inventory fields on Products Edit', data: 'N/A', expected: 'Min Stock is shown while Opening Stock is intentionally hidden' },
]);
addTC('Products View', 'PRD_VIEW', 'Products View - Displays read-only product details and BACK button', 'Positive', 'Product ID 30 exists', '1. Open Products View\n2. Verify product details and BACK button', 'Product ID 30', 'Read-only product details render; BACK navigates to list', 'High', 'Y');
addTC('Products View', 'PRD_VIEW', 'Products View - Invalid product ID handling', 'Negative', 'User logged in', '1. Navigate to /product/1/view/999999', '999999', 'Graceful empty/error state without app crash', 'Low', 'Y');
addTC('Products View', 'PRD_VIEW', 'Products View - Reload persistence', 'Edge', 'On Products View', '1. Reload page', 'Reload', 'Same product details remain visible', 'Low', 'Y');
addListCases('Products List', 'PRD_LST', 'NAME, SKU, STOCK, PRICE, ACTIONS', 'Products');

// 2. SERVICES (Add, Edit, List)
const S_ADD = 'Services Add';
addTC(S_ADD, 'SRV_ADD', 'Empty SAVE validation (Known Bug: silent fail)', 'Negative', 'On Services Add', '1. Leave all fields empty\n2. Click SAVE', 'None', '5 fields marked aria-invalid="true"; no inline/toast text (Known Bug)', 'High', 'Y');
addTextFieldCases(S_ADD, 'SRV_ADD', 'Enter Name', { required: true, valid: 'Annual Maintenance' });
addTextFieldCases(S_ADD, 'SRV_ADD', 'Enter the SKU', { required: true, valid: 'SRV-001' });
addTextFieldCases(S_ADD, 'SRV_ADD', 'Enter HSN Code', { required: true, valid: '9987' });
addTextFieldCases(S_ADD, 'SRV_ADD', 'Enter Sales Price', { required: true, valid: '500.00', numericOnly: true, decimalAllowed: true });
addTextFieldCases(S_ADD, 'SRV_ADD', 'Enter Purchase Price', { required: true, valid: '300.00', numericOnly: true, decimalAllowed: true });
addDropdownCases(S_ADD, 'SRV_ADD', 'UOM', { required: false, validOption: 'PCS', isMasterDependent: true, masterName: 'UOM' });
addEditCases('Services Edit', 'SRV_EDT', 'Services', [
  { scenario: 'Services Edit - SKU field is non-editable', type: 'Positive', steps: '1. Open Services Edit\n2. Check Enter the SKU disabled/readonly state', data: 'Disabled/ReadOnly', expected: 'SKU input is disabled/non-editable on Services Edit' },
]);
addListCases('Services List', 'SRV_LST', 'NAME, SKU, HSN CODE, PRICE, ACTIONS', 'Services');

// 3. UOM (Add, Edit, List)
const U_ADD = 'UOM Add';
addTC(U_ADD, 'UOM_ADD', 'Empty SAVE validation (Known Bug: silent fail)', 'Negative', 'On UOM Add', '1. Leave Enter Name empty\n2. Click SAVE', 'None', 'Enter Name marked aria-invalid="true"; no inline/toast text', 'High', 'Y');
addTextFieldCases(U_ADD, 'UOM_ADD', 'Enter Name', { required: true, valid: 'Carton_QA' });
addTextFieldCases(U_ADD, 'UOM_ADD', 'Short Name / Symbol (Optional)', { required: false, valid: 'CTN' });
addEditCases('UOM Edit', 'UOM_EDT', 'UOM');
addListCases('UOM List', 'UOM_LST', 'NAME, ACTIONS', 'UOM');

// 4. BUNDLE CONFIGURATION (Add, Edit, List)
const B_ADD = 'Bundle Configuration Add';
addTC(B_ADD, 'BND_ADD', 'Empty SAVE validation (Known Bug: silent fail)', 'Negative', 'On Bundle Configuration Add', '1. Leave fields empty\n2. Click SAVE', 'None', 'Search Product & Qty marked aria-invalid="true"; no inline/toast text', 'High', 'Y');
addTextFieldCases(B_ADD, 'BND_ADD', 'Bundle Name', { required: true, valid: 'Starter Kit Bundle' });
addDropdownCases(B_ADD, 'BND_ADD', 'Search Product', { required: true, validOption: 'Product 1', isMasterDependent: true, masterName: 'Products' });
addTC(B_ADD, 'BND_ADD', 'UOM auto-populates when Product is selected', 'Positive', 'On Bundle Configuration Add', '1. Select a product in Search Product\n2. Inspect row UOM dropdown', 'Product 1', 'Row UOM dropdown automatically populates with product UOM', 'High', 'Y');
addTextFieldCases(B_ADD, 'BND_ADD', 'Qty', { required: true, valid: '2', numericOnly: true, decimalAllowed: true });
addEditCases('Bundle Configuration Edit', 'BND_EDT', 'Bundle Configuration');
addListCases('Bundle Configuration List', 'BND_LST', 'NAME, PRODUCTS, ACTIONS', 'Bundle Configuration');

// 5. HSN CODE (Add, Edit, List)
const H_ADD = 'HSN Code Add';
addTC(H_ADD, 'HSN_ADD', 'Empty SAVE validation (Known Bug: silent fail)', 'Negative', 'On HSN Code Add', '1. Leave fields empty\n2. Click SAVE', 'None', 'Enter HSN Code & Enter Description marked aria-invalid="true"', 'High', 'Y');
addDropdownCases(H_ADD, 'HSN_ADD', 'Type*', { required: true, validOption: 'Product' });
addTextFieldCases(H_ADD, 'HSN_ADD', 'Enter HSN Code', { required: true, valid: '848180', numericOnly: true });
addTextFieldCases(H_ADD, 'HSN_ADD', 'Enter Description', { required: true, valid: 'Industrial valves and spares' });
addEditCases('HSN Code Edit', 'HSN_EDT', 'HSN Code', [
  { scenario: 'HSN Code Edit - Switching Type* (Product/Service) does not alter fields', type: 'Positive', steps: '1. Change Type* between Product and Service', data: 'Product / Service', expected: 'No fields are hidden or added when switching Type*' },
]);
addListCases('HSN Code List', 'HSN_LST', 'HSN CODE, TYPE, DESCRIPTION, ACTIONS', 'HSN Code');

// 6. TAX GROUP (Add, Edit, List)
const TG_ADD = 'Tax Group Add';
addTC(TG_ADD, 'TGR_ADD', 'Empty SAVE validation (Known Bug: silent fail)', 'Negative', 'On Tax Group Add', '1. Leave fields empty\n2. Click SAVE', 'None', 'Enter Name, Enter Tax No, Enter Tax % marked aria-invalid="true"', 'High', 'Y');
addDropdownCases(TG_ADD, 'TGR_ADD', 'Tax Type*', { required: true, validOption: 'GST' });
addTextFieldCases(TG_ADD, 'TGR_ADD', 'Enter Name', { required: true, valid: 'GST 18% Group' });
addTextFieldCases(TG_ADD, 'TGR_ADD', 'Enter Tax No', { required: true, valid: 'TAX-18' });
addTextFieldCases(TG_ADD, 'TGR_ADD', 'Enter Tax %', { required: true, valid: '18', numericOnly: true, decimalAllowed: true });
addDropdownCases(TG_ADD, 'TGR_ADD', 'Select Intra Group', { required: true, validOption: 'CGST + SGST', isMasterDependent: true, masterName: 'Tax' });
addDropdownCases(TG_ADD, 'TGR_ADD', 'Select Inter Group', { required: true, validOption: 'IGST', isMasterDependent: true, masterName: 'Tax' });
addEditCases('Tax Group Edit', 'TGR_EDT', 'Tax Group', [
  { scenario: 'Tax Group Edit - Already mapped Intra/Inter taxes are excluded from dropdown options', type: 'Positive', steps: '1. Open Tax Group Edit\n2. Inspect Select Intra Group & Select Inter Group options', data: 'Mapped taxes excluded', expected: 'Previously mapped taxes do not reappear in the dropdown options' },
]);
addListCases('Tax Group List', 'TGR_LST', 'NAME, TAX %, ACTIONS', 'Tax Group');

// 7. TAX (Add, Edit, List)
const T_ADD = 'Tax Add';
addTC(T_ADD, 'TAX_ADD', 'Empty SAVE validation (Known Bug: silent fail)', 'Negative', 'On Tax Add', '1. Leave fields empty\n2. Click SAVE', 'None', 'Enter Name, Enter Tax No, Enter Tax % marked aria-invalid="true"', 'High', 'Y');
addDropdownCases(T_ADD, 'TAX_ADD', 'Tax Type*', { required: true, validOption: 'CGST' });
addTextFieldCases(T_ADD, 'TAX_ADD', 'Enter Name', { required: true, valid: 'CGST 9%' });
addTextFieldCases(T_ADD, 'TAX_ADD', 'Enter Tax No', { required: true, valid: 'CGST-9' });
addTextFieldCases(T_ADD, 'TAX_ADD', 'Enter Tax %', { required: true, valid: '9', numericOnly: true, decimalAllowed: true });
addEditCases('Tax Edit', 'TAX_EDT', 'Tax');
addListCases('Tax List', 'TAX_LST', 'NAME, TAX TYPE, TAX %, ACTIONS', 'Tax');

// 8. CATEGORY (Add, Edit, List)
const C_ADD = 'Category Add';
addTC(C_ADD, 'CAT_ADD', 'Empty SAVE validation (Known Bug: silent fail)', 'Negative', 'On Category Add', '1. Leave Enter Name empty\n2. Click SAVE', 'None', 'Enter Name marked aria-invalid="true"', 'High', 'Y');
addTextFieldCases(C_ADD, 'CAT_ADD', 'Enter Name', { required: true, valid: 'Electrical Spares' });
addEditCases('Category Edit', 'CAT_EDT', 'Category', [
  { scenario: 'Category Edit - Image upload control available on Edit', type: 'Positive', steps: '1. Open Category Edit\n2. Upload valid PNG/JPG image', data: 'sample.png', expected: 'Image uploads and previews on Category Edit' },
]);
addListCases('Category List', 'CAT_LST', 'NAME, ACTIONS', 'Category');

// 9. DELIVERY CHALLAN (Add, Edit, List)
const DC_ADD = 'Delivery Challan Add';
addTC(DC_ADD, 'DC_ADD', 'Empty SAVE validation (Known Bug: Cost Center* missing validation)', 'Negative', 'On Delivery Challan Add', '1. Leave fields empty\n2. Click SAVE', 'None', 'Product list..., Qty, Uom Details... marked aria-invalid="true"; Cost Center* missing validation (Known Bug)', 'High', 'Y');
addDropdownCases(DC_ADD, 'DC_ADD', 'From Cost Center*', { required: true, validOption: 'Sivakasi' });
addDropdownCases(DC_ADD, 'DC_ADD', 'To Cost Center*', { required: true, validOption: 'Main Branch' });
addDropdownCases(DC_ADD, 'DC_ADD', 'Product list...', { required: true, validOption: 'Product 1', isMasterDependent: true, masterName: 'Products' });
addTC(DC_ADD, 'DC_ADD', 'Uom Details... filters/populates based on selected Product', 'Positive', 'On Delivery Challan Add', '1. Select a product in Product list...\n2. Open Uom Details...', 'Product 1', 'Uom Details... displays UOM(s) matching selected product', 'High', 'Y');
addDropdownCases(DC_ADD, 'DC_ADD', 'Uom Details...', { required: true, validOption: 'Kg' });
addTextFieldCases(DC_ADD, 'DC_ADD', 'Qty', { required: true, valid: '5', numericOnly: true, decimalAllowed: true });
addEditCases('Delivery Challan Edit', 'DC_EDT', 'Delivery Challan');
addListCases('Delivery Challan List', 'DC_LST', 'CHALLAN NO, FROM, TO, ACTIONS', 'Delivery Challan');

const wb = XLSX.utils.book_new();
const ws = XLSX.utils.json_to_sheet(rows, { header: HEADERS });
ws['!cols'] = [
  { wch: 12 },
  { wch: 26 },
  { wch: 48 },
  { wch: 16 },
  { wch: 32 },
  { wch: 44 },
  { wch: 28 },
  { wch: 48 },
  { wch: 10 },
  { wch: 16 },
];
XLSX.utils.book_append_sheet(wb, ws, 'TestCases');
XLSX.writeFile(wb, OUT_PATH);

console.log(`Generated ${rows.length} test cases in ${OUT_PATH}`);
