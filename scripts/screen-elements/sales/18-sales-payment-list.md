# 18 — Sales Payment List

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/advancepayment/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/advancepayment/list/page/1`)
- **Page Title:** `Sales Payment | LBSCS`
- **Breadcrumb Text:** `Sales Payment`
- **JSON:** [18-sales-payment-list.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/sales/18-sales-payment-list.json)

---

## Headings
| # | Tag / Role | Level | Text | Suggested Locator |
|---|---|---|---|---|
| 1 | `h6` | 6 | `Dashboard` | `page.getByRole('heading', { name: 'Dashboard' })` |
| 2 | `h6` | 6 | `Task Management` | `page.getByRole('heading', { name: 'Task Management' })` |
| 3 | `h6` | 6 | `Task Overview` | `page.getByRole('heading', { name: 'Task Overview' })` |
| 4 | `h6` | 6 | `Customer` | `page.getByRole('heading', { name: 'Customer' })` |
| 5 | `h6` | 6 | `Job Card` | `page.getByRole('heading', { name: 'Job Card' })` |
| 6 | `h6` | 6 | `CRM` | `page.getByRole('heading', { name: 'CRM' })` |
| 7 | `h6` | 6 | `Sales` | `page.getByRole('heading', { name: 'Sales' })` |
| 8 | `h6` | 6 | `Enquiry` | `page.getByRole('heading', { name: 'Enquiry' })` |
| 9 | `h6` | 6 | `Sales Estimate` | `page.getByRole('heading', { name: 'Sales Estimate' })` |
| 10 | `h6` | 6 | `Sales Order` | `page.getByRole('heading', { name: 'Sales Order' })` |
| 11 | `h6` | 6 | `Sales Invoice` | `page.getByRole('heading', { name: 'Sales Invoice' })` |
| 12 | `h6` | 6 | `Misc. Invoice` | `page.getByRole('heading', { name: 'Misc. Invoice' })` |
| 13 | `h6` | 6 | `Sales Payment` | `page.getByRole('heading', { name: 'Sales Payment' })` |
| 14 | `h6` | 6 | `Sales Payment Return` | `page.getByRole('heading', { name: 'Sales Payment Return' })` |
| 15 | `h6` | 6 | `Delivery Instruction` | `page.getByRole('heading', { name: 'Delivery Instruction' })` |
| 16 | `h6` | 6 | `Gift Voucher` | `page.getByRole('heading', { name: 'Gift Voucher' })` |
| 17 | `h6` | 6 | `Customer Sales Invoice Return` | `page.getByRole('heading', { name: 'Customer Sales Invoice Return' })` |
| 18 | `h6` | 6 | `Purchase` | `page.getByRole('heading', { name: 'Purchase' })` |
| 19 | `h6` | 6 | `Bank & Cash` | `page.getByRole('heading', { name: 'Bank & Cash' })` |
| 20 | `h6` | 6 | `Accounts` | `page.getByRole('heading', { name: 'Accounts' })` |
| 21 | `h6` | 6 | `Human Resource` | `page.getByRole('heading', { name: 'Human Resource' })` |
| 22 | `h6` | 6 | `Distributor` | `page.getByRole('heading', { name: 'Distributor' })` |
| 23 | `h6` | 6 | `Inventory` | `page.getByRole('heading', { name: 'Inventory' })` |
| 24 | `h6` | 6 | `Products & Services` | `page.getByRole('heading', { name: 'Products & Services' })` |
| 25 | `h6` | 6 | `Master` | `page.getByRole('heading', { name: 'Master' })` |
| 26 | `h6` | 6 | `Utilities` | `page.getByRole('heading', { name: 'Utilities' })` |
| 27 | `h6` | 6 | `Reports` | `page.getByRole('heading', { name: 'Reports' })` |
| 28 | `h6` | 6 | `Change Password` | `page.getByRole('heading', { name: 'Change Password' })` |

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `div[role="columnheader"]` | `ID` | Yes | `page.getByRole('columnheader', { name: 'ID' })` |
| 2 | `div[role="columnheader"]` | `COMPANY` | Yes | `page.getByRole('columnheader', { name: 'COMPANY' })` |
| 3 | `div[role="columnheader"]` | `CUSTOMER` | Yes | `page.getByRole('columnheader', { name: 'CUSTOMER' })` |
| 4 | `div[role="columnheader"]` | `PREFIX` | Yes | `page.getByRole('columnheader', { name: 'PREFIX' })` |
| 5 | `div[role="columnheader"]` | `TOTAL AMOUNT (INR)` | Yes | `page.getByRole('columnheader', { name: 'TOTAL AMOUNT (INR)' })` |
| 6 | `div[role="columnheader"]` | `USED AMOUNT (INR)` | Yes | `page.getByRole('columnheader', { name: 'USED AMOUNT (INR)' })` |
| 7 | `div[role="columnheader"]` | `BALANCE AMOUNT (INR)` | Yes | `page.getByRole('columnheader', { name: 'BALANCE AMOUNT (INR)' })` |
| 8 | `div[role="columnheader"]` | `TOTAL AMOUNT (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'TOTAL AMOUNT (Customer Currency)' })` |
| 9 | `div[role="columnheader"]` | `USED AMOUNT (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'USED AMOUNT (Customer Currency)' })` |
| 10 | `div[role="columnheader"]` | `BALANCE AMOUNT (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'BALANCE AMOUNT (Customer Currency)' })` |
| 11 | `div[role="columnheader"]` | `DATE` | Yes | `page.getByRole('columnheader', { name: 'DATE' })` |
| 12 | `div[role="columnheader"]` | `ACCOUNT` | Yes | `page.getByRole('columnheader', { name: 'ACCOUNT' })` |
| 13 | `div[role="columnheader"]` | `PAYMENT MODE` | Yes | `page.getByRole('columnheader', { name: 'PAYMENT MODE' })` |
| 14 | `div[role="columnheader"]` | `VOUCHER TYPE` | Yes | `page.getByRole('columnheader', { name: 'VOUCHER TYPE' })` |
| 15 | `div[role="columnheader"]` | `CREATED BY` | Yes | `page.getByRole('columnheader', { name: 'CREATED BY' })` |
| 16 | `div[role="columnheader"]` | `ACTION` | Yes | `page.getByRole('columnheader', { name: 'ACTION' })` |

---

## Interactive Controls (Initial Screen)

### Global Header
| Tag / Role | Name | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | `open drawer` | Enabled | `page.getByRole('button', { name: 'open drawer' })` |
| `button` | `Switch to Old Version` | Enabled | `page.getByRole('button', { name: 'Switch to Old Version' })` |
| `button` | `open profile` | Enabled | `page.getByRole('button', { name: 'open profile' })` |
| `button` | `L` | Enabled | `page.getByRole('button', { name: 'L' })` |

### Main Content
| Tag / Role | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `a[role="link"]` | `Dashboard` | Enabled | `page.getByRole('link', { name: 'Dashboard' })` |
| `a[role="link"]` | `Task Management` | Enabled | `page.getByRole('link', { name: 'Task Management' })` |
| `a[role="link"]` | `Task Overview` | Enabled | `page.getByRole('link', { name: 'Task Overview' })` |
| `a[role="link"]` | `Customer` | Enabled | `page.getByRole('link', { name: 'Customer' })` |
| `div[role="button"]` | `Job Card` | Enabled | `page.getByRole('button', { name: 'Job Card' })` |
| `div[role="button"]` | `CRM` | Enabled | `page.getByRole('button', { name: 'CRM' })` |
| `div[role="button"]` | `Sales` | Enabled | `page.getByRole('button', { name: 'Sales' })` |
| `a[role="link"]` | `Enquiry` | Enabled | `page.getByRole('link', { name: 'Enquiry' })` |
| `a[role="link"]` | `Sales Estimate` | Enabled | `page.getByRole('link', { name: 'Sales Estimate' })` |
| `a[role="link"]` | `Sales Order` | Enabled | `page.getByRole('link', { name: 'Sales Order' })` |
| `a[role="link"]` | `Sales Invoice` | Enabled | `page.getByRole('link', { name: 'Sales Invoice' })` |
| `a[role="link"]` | `Misc. Invoice` | Enabled | `page.getByRole('link', { name: 'Misc. Invoice' })` |
| `a[role="link"]` | `Sales Payment` | Enabled | `page.getByRole('link', { name: 'Sales Payment' })` |
| `a[role="link"]` | `Sales Payment Return` | Enabled | `page.getByRole('link', { name: 'Sales Payment Return' })` |
| `a[role="link"]` | `Delivery Instruction` | Enabled | `page.getByRole('link', { name: 'Delivery Instruction' })` |
| `a[role="link"]` | `Gift Voucher` | Enabled | `page.getByRole('link', { name: 'Gift Voucher' })` |
| `a[role="link"]` | `Customer Sales Invoice Return` | Enabled | `page.getByRole('link', { name: 'Customer Sales Invoice Return' })` |
| `div[role="button"]` | `Purchase` | Enabled | `page.getByRole('button', { name: 'Purchase' })` |
| `div[role="button"]` | `Bank & Cash` | Enabled | `page.getByRole('button', { name: 'Bank & Cash' })` |
| `div[role="button"]` | `Accounts` | Enabled | `page.getByRole('button', { name: 'Accounts' })` |
| `div[role="button"]` | `Human Resource` | Enabled | `page.getByRole('button', { name: 'Human Resource' })` |
| `div[role="button"]` | `Distributor` | Enabled | `page.getByRole('button', { name: 'Distributor' })` |
| `div[role="button"]` | `Inventory` | Enabled | `page.getByRole('button', { name: 'Inventory' })` |
| `div[role="button"]` | `Products & Services` | Enabled | `page.getByRole('button', { name: 'Products & Services' })` |
| `div[role="button"]` | `Master` | Enabled | `page.getByRole('button', { name: 'Master' })` |
| `div[role="button"]` | `Utilities` | Enabled | `page.getByRole('button', { name: 'Utilities' })` |
| `div[role="button"]` | `Reports` | Enabled | `page.getByRole('button', { name: 'Reports' })` |
| `a[role="link"]` | `Change Password` | Enabled | `page.getByRole('link', { name: 'Change Password' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |
| `button` | `+ Add New` | Enabled | `page.getByRole('button', { name: '+ Add New' })` |
| `button` | `Columns` | Enabled | `page.getByRole('button', { name: 'Columns' })` |
| `div[role="combobox"]` | `50` | Enabled | `page.getByRole('combobox', { name: '50' })` |
| `button` | `Go to previous page` | Disabled | `page.getByRole('button', { name: 'Go to previous page' })` |
| `button` | `page 1` | Enabled | `page.getByRole('button', { name: 'page 1' })` |
| `button` | `Go to page 2` | Enabled | `page.getByRole('button', { name: 'Go to page 2' })` |
| `button` | `Go to next page` | Enabled | `page.getByRole('button', { name: 'Go to next page' })` |
| `button` | *(unnamed)* | Row action menu trigger (1 per table row; 50 visible buttons); Enabled | `page.getByRole('row').getByRole('button')` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `input[type="text"]` | `Customer Name` | Placeholder: `Customer Name`; id=`filter-customer_id`; Enabled | `page.getByRole('combobox', { name: 'Customer Name' })` |
| `span[role="spinbutton"]` | `Year` | Group: `From Date`; id=`:r1gp:-year`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `From Date`; id=`:r1gp:-month`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `From Date`; id=`:r1gp:-day`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `From Date`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('button', { name: 'Choose date' })` |
| `span[role="spinbutton"]` | `Year` | Group: `To Date`; id=`:r1gu:-year`; Enabled | `page.getByRole('group', { name: 'To Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `To Date`; id=`:r1gu:-month`; Enabled | `page.getByRole('group', { name: 'To Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `To Date`; id=`:r1gu:-day`; Enabled | `page.getByRole('group', { name: 'To Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `To Date`; Enabled | `page.getByRole('group', { name: 'To Date' }).getByRole('button', { name: 'Choose date' })` |
| `input[type="text"]` | `Advance Code` | Placeholder: `Advance Code`; id=`:r1h2:`; Enabled | `page.getByRole('textbox', { name: 'Advance Code' })` |
| `input[type="number"]` | `Total Amount` | Placeholder: `Total Amount`; id=`:r1h3:`; Enabled | `page.getByRole('spinbutton', { name: 'Total Amount' })` |
| `div[role="combobox"]` | `Select Accounts` | Enabled | `page.getByRole('combobox', { name: 'Select Accounts' })` |
| `div[role="combobox"]` | `-Select Payment Mode-` | Enabled | `page.getByRole('combobox', { name: '-Select Payment Mode-' })` |
| `input[type="text"]` | `Created By` | Placeholder: `Created By`; id=`filter-created_by_id`; Enabled | `page.getByRole('combobox', { name: 'Created By' })` |
| `div[role="combobox"]` | `Prefix` | Enabled | `page.getByRole('combobox', { name: 'Prefix' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:r1hc:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `ID` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ID' })` |
| `input[type="checkbox"]` | `COMPANY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'COMPANY' })` |
| `input[type="checkbox"]` | `CUSTOMER` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CUSTOMER' })` |
| `input[type="checkbox"]` | `PREFIX` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PREFIX' })` |
| `input[type="checkbox"]` | `TOTAL AMOUNT (INR)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'TOTAL AMOUNT (INR)' })` |
| `input[type="checkbox"]` | `USED AMOUNT (INR)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'USED AMOUNT (INR)' })` |
| `input[type="checkbox"]` | `BALANCE AMOUNT (INR)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'BALANCE AMOUNT (INR)' })` |
| `input[type="checkbox"]` | `TOTAL AMOUNT (Customer Currency)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'TOTAL AMOUNT (Customer Currency)' })` |
| `input[type="checkbox"]` | `USED AMOUNT (Customer Currency)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'USED AMOUNT (Customer Currency)' })` |
| `input[type="checkbox"]` | `BALANCE AMOUNT (Customer Currency)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'BALANCE AMOUNT (Customer Currency)' })` |
| `input[type="checkbox"]` | `DATE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'DATE' })` |
| `input[type="checkbox"]` | `ACCOUNT` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ACCOUNT' })` |
| `input[type="checkbox"]` | `PAYMENT MODE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PAYMENT MODE' })` |
| `input[type="checkbox"]` | `VOUCHER TYPE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'VOUCHER TYPE' })` |
| `input[type="checkbox"]` | `CREATED BY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CREATED BY' })` |
| `input[type="checkbox"]` | `ACTION` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ACTION' })` |
| `input[type="checkbox"]` | `Show/Hide All` | Checked; Enabled | `page.getByRole('checkbox', { name: 'Show/Hide All' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |

### 3. Row Action Menu (Row action button in ACTION column)
- `menuitem` `"View"` — `page.getByRole('menuitem', { name: 'View' })`
- `menuitem` `"Print"` — `page.getByRole('menuitem', { name: 'Print' })`

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*

---

## Notes
- Row action menu opened; no Delete option present on row 0.
