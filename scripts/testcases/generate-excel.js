const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const OUT_PATH = path.resolve(__dirname, '../../docs/testcases/Product_Module_TestCases.xlsx');

const HEADERS = [
  'TC_ID',
  'Screen',
  'Scenario',
  'Test Type',
  'Preconditions',
  'Steps',
  'Test Data',
  'Expected Result',
  'Priority',
  'Automatable (Y/N)',
];

const rows = [];
let seq = 1;
function addTC(screen, prefix, scenario, testType, preconditions, steps, testData, expectedResult, priority = 'Medium', automatable = 'Y') {
  const id = `${prefix}_${String(seq).padStart(3, '0')}`;
  seq += 1;
  rows.push({
    TC_ID: id,
    Screen: screen,
    Scenario: scenario,
    'Test Type': testType,
    Preconditions: preconditions,
    Steps: steps,
    'Test Data': testData,
    'Expected Result': expectedResult,
    Priority: priority,
    'Automatable (Y/N)': automatable,
  });
}

function addFieldCases(screen, prefix, fieldName, {
  positiveData,
  positiveExpected,
  negativeData,
  negativeExpected,
  edgeData,
  edgeExpected,
  preconditions = 'User is logged into Beta 2.0 and on the target screen',
  priority = 'Medium',
  automatable = 'Y',
}) {
  addTC(
    screen,
    prefix,
    `${fieldName} - Valid input`,
    'Positive',
    preconditions,
    `1. Locate "${fieldName}"\n2. Enter or select valid value`,
    positiveData,
    positiveExpected,
    priority,
    automatable
  );
  addTC(
    screen,
    prefix,
    `${fieldName} - Invalid / rejected input`,
    'Negative',
    preconditions,
    `1. Locate "${fieldName}"\n2. Enter invalid value or leave required field empty`,
    negativeData,
    negativeExpected,
    priority,
    automatable
  );
  addTC(
    screen,
    prefix,
    `${fieldName} - Boundary / whitespace / special chars`,
    'Edge',
    preconditions,
    `1. Locate "${fieldName}"\n2. Enter boundary, leading/trailing spaces, or special characters`,
    edgeData,
    edgeExpected,
    'Low',
    automatable
  );
}

// ============================================================================
// 1. PURCHASE INVOICE (Add, Edit, List, View)
// ============================================================================
seq = 1;
const PI_ADD = 'Purchase Invoice Add';
addTC(PI_ADD, 'PI_ADD', 'Empty SAVE validation (System Bug)', 'Negative', 'On Purchase Invoice Add with empty form', '1. Leave all mandatory fields empty\n2. Click SAVE', 'None', 'Form does not submit/navigate; currently fails silently with no inline .Mui-error or toast (System Bug)', 'High', 'Y');
addFieldCases(PI_ADD, 'PI_ADD', 'Bill From *', {
  positiveData: 'Sakthi USD Customer / Kannan',
  positiveExpected: 'Vendor selected; Address, Tax No, Cost Center (Sivakasi), and currency ($ or ₹) auto-populate',
  negativeData: 'Empty / Non-existent vendor "ZZZ_NO_VENDOR"',
  negativeExpected: 'No matching option in listbox; form cannot be saved without Bill From *',
  edgeData: '  Kannan  (leading/trailing spaces) or 1-char search "B"',
  edgeExpected: 'Search filters vendor list cleanly when >= 2 chars entered; leading/trailing spaces handled',
  priority: 'High',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Invoice Prefix', {
  positiveData: 'EST or 20',
  positiveExpected: 'Selected prefix (EST / 20) is applied',
  negativeData: 'Unlisted prefix option',
  negativeExpected: 'Only configured dropdown options (Invoice Number, EST, 20) are selectable',
  edgeData: 'Switch between EST and 20 before saving',
  edgeExpected: 'Prefix updates cleanly without clearing vendor or item rows',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Invoice No *', {
  positiveData: 'INV-2026-001',
  positiveExpected: 'Invoice No accepts alphanumeric/free text',
  negativeData: 'Empty Invoice No on SAVE',
  negativeExpected: 'Submission blocked (System Bug: no visible inline/toast error on empty SAVE)',
  edgeData: '  ABC-!@#-99  (free text, special chars, leading/trailing spaces, max length pending)',
  edgeExpected: 'Free text and special chars are accepted per confirmed rule; max length pending in pending_rules.md',
  priority: 'High',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Invoice Date *', {
  positiveData: 'Current date (YYYY/MM/DD)',
  positiveExpected: 'Date spinbuttons (Year/Month/Day) and picker accept valid date',
  negativeData: 'Invalid calendar day (e.g. Month=02, Day=31)',
  negativeExpected: 'Date picker clamps or rejects invalid calendar date',
  edgeData: 'Leap year date 2024/02/29',
  edgeExpected: 'Leap year date accepted cleanly',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Due Date *', {
  positiveData: 'Invoice Date + Payment Terms days',
  positiveExpected: 'Due Date accepts valid date',
  negativeData: 'Due Date earlier than Invoice Date',
  negativeExpected: 'Verify if validation warns or allows back-dated due date',
  edgeData: 'Same date as Invoice Date (Due On Receipt)',
  edgeExpected: 'Accepted cleanly',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Address & Tax No', {
  positiveData: 'Auto-filled from Bill From (Sakthi USD Customer -> 33RTHYU5678R5T; Kannan -> 33AAACH7409R1Z8)',
  positiveExpected: 'Address and Tax No auto-populate from Customer Master',
  negativeData: 'Special chars in editable Address / Tax No if unlocked',
  negativeExpected: 'Verify invalid GSTIN format handling if editable',
  edgeData: 'Vendor with empty Address/Tax No',
  edgeExpected: 'Fields remain blank without crashing',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Payment Terms', {
  positiveData: 'Due On Receipt days',
  positiveExpected: 'Payment Terms selected from dropdown (11+ options)',
  negativeData: 'Invalid/non-existent option',
  negativeExpected: 'Cannot select unlisted option',
  edgeData: 'Change Payment Terms after setting Invoice Date',
  edgeExpected: 'Updates cleanly',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Cost Center *', {
  positiveData: 'Sivakasi (default) or Main Branch',
  positiveExpected: 'Defaults to Sivakasi; Main Branch selectable',
  negativeData: 'Unselected Cost Center',
  negativeExpected: 'Cannot save without Cost Center *',
  edgeData: 'Switch between Sivakasi and Main Branch',
  edgeExpected: 'Selection updates without resetting items',
});
addFieldCases(PI_ADD, 'PI_ADD', 'TCS', {
  positiveData: 'Purchase Tax',
  positiveExpected: 'Purchase Tax applied to summary TCS total',
  negativeData: 'Unlisted TCS option',
  negativeExpected: 'Only configured TCS options selectable',
  edgeData: 'Toggle TCS after adding items',
  edgeExpected: 'Grand Total recalculates with TCS',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Is Flatted Discount (% / Amount)', {
  positiveData: 'Check Is Flatted Discount -> choose % = 15 OR Amount = 250.50',
  positiveExpected: 'Reveals dropdown (% / Amount) and value textbox; recalculates Discount & Grand Total',
  negativeData: 'Choose % and enter 105 (> 100) or letters "abc"',
  negativeExpected: '% should not exceed 100; non-numeric letters rejected in Amount decimal field',
  edgeData: '% = 100 (boundary) or Amount = 0.01',
  edgeExpected: '100% and 0.01 decimal accepted cleanly',
  priority: 'High',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Item Row - Search item... (NAME) & UOM', {
  positiveData: 'Select Bill From first, then select "AC Compressor"',
  positiveExpected: 'Item row populates UOM and default Price',
  negativeData: 'Select Product BEFORE Bill From; OR add same Product twice',
  negativeExpected: 'Popup dialog appears prompting user to click OK (both for missing Bill From and duplicate product)',
  edgeData: 'Search with leading/trailing spaces or 2 chars',
  edgeExpected: 'Autocomplete filters matching items',
  priority: 'High',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Item Row - QTY, PRICE, DISCOUNT', {
  positiveData: 'QTY=2, PRICE=1500, DISCOUNT=10%',
  positiveExpected: 'ROW TOTAL, TOTAL QUANTITY, Sub Total, Tax, and Grand Total ($ or ₹) calculate accurately',
  negativeData: 'QTY=-5 / "abc" / "!@#$%"',
  negativeExpected: 'Letters/special chars rejected; negative sign stripped (5)',
  edgeData: 'QTY=0, PRICE=0.01, DISCOUNT=100%',
  edgeExpected: 'Row total calculates as 0.00 without NaN',
});
addFieldCases(PI_ADD, 'PI_ADD', 'Round off', {
  positiveData: '-0.50 or 0.50',
  positiveExpected: 'Both positive and negative Round off values accepted and reflected in Grand Total',
  negativeData: 'Letters "abc" or special chars "!@#"',
  negativeExpected: 'Non-numeric input rejected by number field',
  edgeData: '0.00 or -0.99',
  edgeExpected: 'Grand Total adjusts by exact decimal',
});
addTC(PI_ADD, 'PI_ADD', 'Multi-currency display for Sakthi USD Customer ($) vs Kannan (₹)', 'Positive', 'On Purchase Invoice Add', '1. Select Sakthi USD Customer and add an item\n2. Verify Sub Total and Grand Total show USD ($)\n3. Reload and select Kannan\n4. Verify Sub Total and Grand Total show INR (₹)', 'Sakthi USD Customer, Kannan', 'Currency symbol in Sub Total and Grand Total reflects vendor currency ($ vs ₹)', 'High', 'Y');
addTC(PI_ADD, 'PI_ADD', 'Master dependency - Purchase-enabled Customer appears in Bill From *', 'Positive', 'Customer created in Customer Master with Purchase checkbox selected', '1. Open Purchase Invoice Add\n2. Search customer name in Bill From *', 'Sakthi USD Customer / Kannan', 'Purchase-enabled customer appears in Bill From * dropdown', 'High', 'Y');

// Purchase Invoice Edit
const PI_EDIT = 'Purchase Invoice Edit';
addTC(PI_EDIT, 'PI_EDIT', 'Saved values load correctly on Edit screen', 'Positive', 'Existing Purchase Invoice /edit/7', '1. Navigate to /purchase/purchaseinvoice/1/edit/7\n2. Inspect Bill From, Invoice No, Cost Center, and item rows', 'Bill From=Kannan, Invoice No=345, Cost Center=Sivakasi', 'All saved header and item row values load accurately', 'High', 'Y');
addTC(PI_EDIT, 'PI_EDIT', 'Changing Bill From opens confirmation dialog to clear products', 'Positive', 'On Purchase Invoice Edit /edit/7 with existing items', '1. Change Bill From * from Kannan to Kannan', 'Kannan', 'Confirmation dialog appears stating products will be cleared as Vendor is changing', 'High', 'Y');
addTC(PI_EDIT, 'PI_EDIT', 'Edit changes persist after SAVE and reload', 'Positive', 'On Purchase Invoice Edit (newly created test record)', '1. Update Invoice No or Cost Center\n2. Click SAVE\n3. Reload Edit/View page', 'Cost Center=Main Branch', 'Updated value persists after reload', 'High', 'Y');
addTC(PI_EDIT, 'PI_EDIT', 'Clearing required fields and clicking SAVE blocks save', 'Negative', 'On Purchase Invoice Edit /edit/7', '1. Clear Invoice No *\n2. Click SAVE', 'Empty Invoice No *', 'Save is blocked and record is not corrupted', 'High', 'Y');

// Purchase Invoice List & View
const PI_LIST = 'Purchase Invoice List';
addTC(PI_LIST, 'PI_LIST', 'Verify List columns, Search popover, Columns panel, Sort & Pagination', 'Positive', 'On Purchase Invoice List', '1. Verify 14 columns\n2. Click Search to open #filter-popover\n3. Click Columns to toggle columns\n4. Sort column header & check pagination', 'Column=INVOICE NO', 'All list controls operate cleanly', 'High', 'Y');
addTC(PI_LIST, 'PI_LIST', 'Search non-existent Invoice No returns empty state', 'Negative', 'On Purchase Invoice List', '1. Open Search\n2. Filter by non-existent Invoice No\n3. Click Search', 'NON_EXISTENT_INV_999999', '0 matching rows / No rows overlay shown', 'Medium', 'Y');
addTC(PI_LIST, 'PI_LIST', 'Row action menu View, Edit, Delete (dismiss Delete)', 'Positive', 'On Purchase Invoice List with >= 1 row', '1. Click row action button\n2. Verify View, Edit, Delete menu items\n3. Click Delete then click No/Cancel', 'Row 0', 'View/Edit navigate properly; Delete confirmation cancels without deleting', 'High', 'Y');

const PI_VIEW = 'Purchase Invoice View';
addTC(PI_VIEW, 'PI_VIEW', 'Unpaid Invoice (/view/2) has active Make Payment button', 'Positive', 'Unpaid Purchase Invoice /view/2', '1. Navigate to /purchaseinvoice/1/view/2\n2. Check Make Payment button\n3. Click Make Payment', 'Invoice ID 2', 'Make Payment button is enabled and opens payment flow', 'High', 'Y');
addTC(PI_VIEW, 'PI_VIEW', 'Paid Invoice (/view/7) disables Make Payment button', 'Edge', 'Settled Purchase Invoice /view/7', '1. Navigate to /purchaseinvoice/1/view/7\n2. Check Make Payment button state', 'Invoice ID 7', 'Make Payment button is disabled', 'Medium', 'Y');

// ============================================================================
// 2. PURCHASE PAYMENT (Add, List, View)
// ============================================================================
seq = 1;
const PP_ADD = 'Purchase Payment Add';
addTC(PP_ADD, 'PP_ADD', 'Empty SAVE validation (System Bug)', 'Negative', 'On Purchase Payment Add with empty form', '1. Click SAVE without filling mandatory fields', 'None', 'Form does not submit; no inline/toast error shown (System Bug)', 'High', 'Y');
addFieldCases(PP_ADD, 'PP_ADD', 'Customer Name * (Vendor)', {
  positiveData: 'Sakthi USD Customer (USD) / Kannan (INR)',
  positiveExpected: 'Customer selected; Currency* unlocks USD/INR, Accounts* filters by currency, Pending Purchase Order table populates if open POs exist',
  negativeData: 'Non-existent customer "ZZZ_NO_CUST"',
  negativeExpected: 'No matching option; cannot save without Customer Name *',
  edgeData: '  Kannan  (leading/trailing spaces)',
  edgeExpected: 'Autocomplete matches customer cleanly',
  priority: 'High',
});
addFieldCases(PP_ADD, 'PP_ADD', 'Currency * & Accounts *', {
  positiveData: 'Select Sakthi USD Customer -> Currency=USD -> select USD Account',
  positiveExpected: 'Accounts* dropdown filters to accounts matching selected currency',
  negativeData: 'Leave Accounts* unselected and click SAVE',
  negativeExpected: 'Submission blocked',
  edgeData: 'Switch customer from USD (Sakthi USD Customer) to INR (Kannan)',
  edgeExpected: 'Currency* and Accounts* update to INR accounts',
  priority: 'High',
});
addFieldCases(PP_ADD, 'PP_ADD', 'Payment Date *', {
  positiveData: 'Valid date YYYY/MM/DD',
  positiveExpected: 'Date spinbuttons accept valid date',
  negativeData: 'Invalid day e.g. 32',
  negativeExpected: 'Rejected/clamped by date picker',
  edgeData: 'Past date vs today',
  edgeExpected: 'Accepted cleanly',
});
addFieldCases(PP_ADD, 'PP_ADD', 'Amount *', {
  positiveData: '1000.50',
  positiveExpected: 'Decimal amount accepted',
  negativeData: '-5 (negative sign stripped to 5) or "abc"',
  negativeExpected: 'Negative sign stripped (confirmed behavior); letters rejected',
  edgeData: '0 or 0.01',
  edgeExpected: 'Verify zero vs minimum positive decimal handling',
  priority: 'High',
});
addFieldCases(PP_ADD, 'PP_ADD', 'Mode *, Category, Prefix, Receipt No, Comments', {
  positiveData: 'Mode=Cash, Comments="Advance payment"',
  positiveExpected: 'All optional and required fields accept valid values',
  negativeData: 'Mode* unselected on SAVE',
  negativeExpected: 'Submission blocked',
  edgeData: '  Comments with spaces & Ref#2026!  ',
  edgeExpected: 'Special chars and spaces accepted without breaking UI',
});
addTC(PP_ADD, 'PP_ADD', 'Pending Purchase Order table populates for customer with >= 2 open POs', 'Positive', 'Customer has >= 2 open Purchase Orders', '1. Select customer in Customer Name *\n2. Inspect Pending Purchase Order table', 'Sakthi USD Customer / Kannan', 'Pending Purchase Order rows appear with Purchase Order Date, Code, Amount', 'High', 'Y');

const PP_LIST = 'Purchase Payment List';
addTC(PP_LIST, 'PP_LIST', 'Verify List columns, Search popover, Columns panel, Sort, Pagination & Row actions', 'Positive', 'On Purchase Payment List', '1. Verify 12 columns\n2. Open Search popover\n3. Open Columns panel\n4. Open row action menu (View/Delete -> Cancel)', 'Row 0', 'All list controls function without error', 'High', 'Y');

const PP_VIEW = 'Purchase Payment View';
addTC(PP_VIEW, 'PP_VIEW', 'Verify read-only summary fields and BACK navigation on /view/133', 'Positive', 'On Purchase Payment View /view/133', '1. Read Date, Company Name, Customer Name, Account Name, Total Amount, Used Amount, Balance Amount, Payment Mode, Status, Prefix, Comments\n2. Click BACK', 'CustomerName=Kannan, Mode=Cash, Status=used', 'All read-only text values match saved record and BACK returns to list', 'High', 'Y');

// ============================================================================
// 3. PURCHASE PAYMENT RETURN (Add, List, View)
// ============================================================================
seq = 1;
const PPR_ADD = 'Purchase Payment Return Add';
addTC(PPR_ADD, 'PPR_ADD', 'Empty SAVE validation (System Bug)', 'Negative', 'On Purchase Payment Return Add with empty form', '1. Click SAVE without selecting Advance*', 'None', 'Form does not submit; no inline/toast error shown (System Bug)', 'High', 'Y');
addFieldCases(PPR_ADD, 'PPR_ADD', 'Advance *', {
  positiveData: 'Select entry formatted as CustomerName-Amount(Advance) e.g. Kannan-25000.00(Advance)',
  positiveExpected: 'Advance* selected and Balance Amount * auto-fills with remaining unutilised amount',
  negativeData: 'Leave Advance* empty on SAVE',
  negativeExpected: 'Submission blocked',
  edgeData: 'Advance with 0.00 remaining balance (if listed)',
  edgeExpected: 'Balance Amount shows 0.00 and Amount > 0 is blocked',
  priority: 'High',
});
addFieldCases(PPR_ADD, 'PPR_ADD', 'Balance Amount * & Amount *', {
  positiveData: 'Amount <= auto-filled Balance Amount',
  positiveExpected: 'Valid return amount accepted',
  negativeData: 'Amount > Balance Amount (e.g. 999999999) OR negative "-5"',
  negativeExpected: 'Amount > Balance Amount triggers toast ("Advance Balance amount is less than payment amount..."); "-" is stripped from -5',
  edgeData: 'Amount == exact Balance Amount (boundary) or 0.01',
  edgeExpected: 'Exact balance amount accepted cleanly',
  priority: 'High',
});
addFieldCases(PPR_ADD, 'PPR_ADD', 'Refund Date *, Accounts *, Payment Mode *, Description', {
  positiveData: 'Valid Refund Date, Accounts*, Payment Mode=Cash, Description="Refund"',
  positiveExpected: 'Fields accept valid input',
  negativeData: 'Leave Accounts* or Payment Mode* empty on SAVE',
  negativeExpected: 'Submission blocked',
  edgeData: '  RET/2026-#01  (leading/trailing spaces & special chars in Description)',
  edgeExpected: 'Description accepts special chars and spaces',
});
addTC(PPR_ADD, 'PPR_ADD', 'Dependency - Advance created in Purchase Payment appears in Advance * dropdown', 'Positive', 'Unutilised advance exists from Purchase Payment Add', '1. Open Purchase Payment Return Add\n2. Open Advance* dropdown', 'CustomerName-Amount(Advance)', 'Newly created unutilised advance appears in Advance* list', 'High', 'Y');

const PPR_LIST = 'Purchase Payment Return List';
addTC(PPR_LIST, 'PPR_LIST', 'Verify List columns, Search popover, Columns panel, Sort, Pagination & Row actions', 'Positive', 'On Purchase Payment Return List', '1. Verify 10 columns\n2. Test Search popover, Columns panel, and Row action menu', 'Row 0', 'All list controls operate cleanly', 'High', 'Y');

const PPR_VIEW = 'Purchase Payment Return View';
addTC(PPR_VIEW, 'PPR_VIEW', 'Verify read-only fields and BACK button on /view/124', 'Positive', 'On Purchase Payment Return View /view/124', '1. Verify Advance, Refund Date, Balance Amount, Amount, Accounts, Payment Mode, Description headings\n2. Click BACK', 'ID 124', 'Read-only view renders and BACK navigates away', 'Medium', 'Y');

// ============================================================================
// 4. GOODS RECEIVED NOTE (Add, Edit, List, View)
// ============================================================================
seq = 1;
const GRN_ADD = 'Goods Received Note Add';
addTC(GRN_ADD, 'GRN_ADD', 'Empty SAVE validation (System Bug)', 'Negative', 'On GRN Add with empty form', '1. Click SAVE without filling Supplier * or items', 'None', 'Form does not submit; no inline/toast error shown (System Bug)', 'High', 'Y');
addFieldCases(GRN_ADD, 'GRN_ADD', 'Supplier *', {
  positiveData: 'Sakthi USD Customer / Kannan',
  positiveExpected: 'Supplier selected; contact details and Cost Center (Sivakasi) populate; no currency-specific fields shown',
  negativeData: 'Empty or non-existent supplier',
  negativeExpected: 'No match; cannot save without Supplier *',
  edgeData: '  Kannan  (leading/trailing spaces)',
  edgeExpected: 'Autocomplete matches supplier cleanly',
  priority: 'High',
});
addFieldCases(GRN_ADD, 'GRN_ADD', 'Date * & Cost Center *', {
  positiveData: 'Valid Date YYYY/MM/DD and Cost Center=Sivakasi / Main Branch',
  positiveExpected: 'Date and Cost Center selected cleanly',
  negativeData: 'Invalid day (32) or unselected Cost Center',
  negativeExpected: 'Date clamped/rejected; missing Cost Center blocks save',
  edgeData: 'Switch Cost Center between Sivakasi and Main Branch',
  edgeExpected: 'Updates cleanly',
});
addFieldCases(GRN_ADD, 'GRN_ADD', 'Item Row - PRODUCTS, UOM, PACK SIZE, DELIVERED QUANTITY, COMMENTS', {
  positiveData: 'Product=Car Wash Kit, PACK SIZE=5.000, DELIVERED QUANTITY=2.00, COMMENTS="Received OK"',
  positiveExpected: 'Item row accepts product, pack size, quantity, and comments',
  negativeData: 'DELIVERED QUANTITY="abc" / "-5" / "!@#$%"',
  negativeExpected: 'Number input rejects letters/special chars',
  edgeData: 'DELIVERED QUANTITY=0; COMMENTS="  Batch#12/A!  "',
  edgeExpected: 'Zero quantity and special chars/spaces in comments handled cleanly',
});
addFieldCases(GRN_ADD, 'GRN_ADD', 'Attachments (2 Mb Max)', {
  positiveData: 'Valid file <= 2 MB',
  positiveExpected: 'File attaches and displays filename chip',
  negativeData: 'File > 2 MB',
  negativeExpected: 'Upload rejected per 2 Mb Max rule (exact error in pending_rules.md)',
  edgeData: 'Special characters in filename',
  edgeExpected: 'Filename handled cleanly',
  automatable: 'N',
});

const GRN_EDIT = 'Goods Received Note Edit';
addTC(GRN_EDIT, 'GRN_EDIT', 'Saved values load correctly on GRN Edit (/edit/3)', 'Positive', 'Existing GRN /edit/3', '1. Navigate to /purchase/goodsReceivedNote/1/edit/3\n2. Inspect Supplier, Date, Attachment, and item row', 'Supplier=Test Cust mxi5j1, Date=2026/11/04, Product=Car Wash Kit', 'Saved values load accurately', 'High', 'Y');
addTC(GRN_EDIT, 'GRN_EDIT', 'Edit changes persist after SAVE and reload', 'Positive', 'On GRN Edit (test record)', '1. Update DELIVERED QUANTITY or COMMENTS\n2. Click SAVE\n3. Reload Edit/View page', 'DELIVERED QUANTITY=3.00', 'Changes persist after reload', 'High', 'Y');
addTC(GRN_EDIT, 'GRN_EDIT', 'Clearing required fields and clicking SAVE blocks save', 'Negative', 'On GRN Edit /edit/3', '1. Clear Supplier * or Cost Center *\n2. Click SAVE', 'Empty required field', 'Save is blocked and original record remains intact', 'High', 'Y');

const GRN_LIST = 'Goods Received Note List';
addTC(GRN_LIST, 'GRN_LIST', 'Verify List columns, Search popover, Columns panel, Sort, Pagination & Row actions', 'Positive', 'On GRN List', '1. Verify 10 columns\n2. Test Search popover, Columns panel, and Row action menu', 'Row 0', 'All list controls operate cleanly', 'High', 'Y');

const GRN_VIEW = 'Goods Received Note View';
addTC(GRN_VIEW, 'GRN_VIEW', 'Verify read-only GRN View (/view/3), attachment button, and BACK navigation', 'Positive', 'On GRN View /view/3', '1. Verify Supplier, Date, Cost Center, Attachments, and item table\n2. Click BACK', 'ID 3', 'All saved GRN details visible and BACK returns to list', 'Medium', 'Y');

// ============================================================================
// 5. PURCHASE ORDER (List, Add, View, Convert to Invoice)
// ============================================================================
seq = 1;
const PO_LIST = 'Purchase Order List';
addTC(PO_LIST, 'PO_LIST', 'Verify List columns, Search popover, Columns panel, Sort, Pagination & Row actions', 'Positive', 'On Purchase Order List', '1. Verify 11 columns\n2. Test Search popover, Columns panel, and Row action menu', 'Row 0', 'All list controls operate cleanly', 'High', 'Y');

const PO_ADD = 'Purchase Order Add';
addTC(PO_ADD, 'PO_ADD', 'Empty SAVE validation (System Bug)', 'Negative', 'On Purchase Order Add with empty form', '1. Click SAVE without filling Bill From * or items', 'None', 'Form does not submit; no inline/toast error shown (System Bug)', 'High', 'Y');
addFieldCases(PO_ADD, 'PO_ADD', 'Bill From *, Prefix, Date *, Address, Tax No, Payment Terms', {
  positiveData: 'Sakthi USD Customer ($) / Kannan (₹)',
  positiveExpected: 'Address, Tax No, and currency symbol in totals auto-populate',
  negativeData: 'Empty Bill From *',
  negativeExpected: 'Submission blocked',
  edgeData: '  Kannan  (leading/trailing spaces)',
  edgeExpected: 'Vendor search matches cleanly',
  priority: 'High',
});
addFieldCases(PO_ADD, 'PO_ADD', 'Is Flatted Discount (% / Amount)', {
  positiveData: 'Check Is Flatted Discount -> % = 10 OR Amount = 150.75',
  positiveExpected: 'Shows dropdown (% / Amount) and dependent textbox; recalculates Discount & Grand Total',
  negativeData: '% = 120 (> 100) or letters "abc" in Amount',
  negativeExpected: '% should not exceed 100; Amount restricts to decimal numbers',
  edgeData: '% = 100 or Amount = 0.01',
  edgeExpected: 'Boundary values accepted cleanly',
  priority: 'High',
});
addFieldCases(PO_ADD, 'PO_ADD', 'Item Row (NAME, UOM, PRICE, QTY, DISCOUNT) & Round off', {
  positiveData: 'AC Compressor, PRICE=1200, QTY=3, DISCOUNT=5%, Round off=-0.25',
  positiveExpected: 'ROW TOTAL and Grand Total calculate accurately; negative Round off allowed',
  negativeData: 'QTY=-5 / PRICE="abc" / "!@#$%"',
  negativeExpected: 'Letters/special chars rejected; negative sign stripped in QTY/PRICE',
  edgeData: 'QTY=0, Round off=0.00',
  edgeExpected: 'Row total calculates cleanly without NaN',
});

const PO_VIEW = 'Purchase Order View';
addTC(PO_VIEW, 'PO_VIEW', 'Verify Purchase Order View (/view/4) details, Edit, Print, and BACK buttons', 'Positive', 'On Purchase Order View /view/4', '1. Verify headings, Bill From, item table, summary totals, BACK, Edit, Print buttons', 'PO ID 4', 'All view details and action buttons are visible', 'High', 'Y');
addTC(PO_VIEW, 'PO_VIEW', 'Convert Purchase Order to Purchase Invoice and verify all fields mapped properly', 'Positive', 'Open/New Purchase Order exists in Purchase Order List/View', '1. Open Purchase Order (View or List row action)\n2. Trigger Convert to Purchase Invoice\n3. Inspect pre-filled Purchase Invoice fields (Bill From, Address, Tax No, Payment Terms, Items, UOM, Qty, Price, Discount, Totals)\n4. Save and verify Invoice', 'PO with Bill From=Kannan, Item=AC Compressor, Qty=3, Price=1200', 'All header fields, item rows, quantities, prices, discounts, and totals map accurately to Purchase Invoice', 'High', 'Y');

const ws = XLSX.utils.json_to_sheet(rows, { header: HEADERS });
ws['!cols'] = [
  { wch: 12 }, // TC_ID
  { wch: 28 }, // Screen
  { wch: 52 }, // Scenario
  { wch: 12 }, // Test Type
  { wch: 36 }, // Preconditions
  { wch: 48 }, // Steps
  { wch: 36 }, // Test Data
  { wch: 52 }, // Expected Result
  { wch: 10 }, // Priority
  { wch: 16 }, // Automatable
];

const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Purchase_TestCases');
XLSX.writeFile(wb, OUT_PATH);
console.log(`Generated ${rows.length} test cases in ${OUT_PATH}`);
