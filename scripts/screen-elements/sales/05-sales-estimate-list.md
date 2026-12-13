# 05 — Sales Estimate List

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/salesestimate/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/list/page/1`)
- **Page Title:** `Sales Estimate | LBSCS`
- **Breadcrumb Text:** `Sales Estimate`
- **JSON:** [05-sales-estimate-list.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/sales/05-sales-estimate-list.json)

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
| 2 | `div[role="columnheader"]` | `LEADS` | Yes | `page.getByRole('columnheader', { name: 'LEADS' })` |
| 3 | `div[role="columnheader"]` | `TOTAL AMOUNT (INR)` | Yes | `page.getByRole('columnheader', { name: 'TOTAL AMOUNT (INR)' })` |
| 4 | `div[role="columnheader"]` | `TOTAL AMOUNT (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'TOTAL AMOUNT (Customer Currency)' })` |
| 5 | `div[role="columnheader"]` | `ESTIMATE DATE` | Yes | `page.getByRole('columnheader', { name: 'ESTIMATE DATE' })` |
| 6 | `div[role="columnheader"]` | `DUE DATE` | Yes | `page.getByRole('columnheader', { name: 'DUE DATE' })` |
| 7 | `div[role="columnheader"]` | `STATUS` | Yes | `page.getByRole('columnheader', { name: 'STATUS' })` |
| 8 | `div[role="columnheader"]` | `CREATED BY` | Yes | `page.getByRole('columnheader', { name: 'CREATED BY' })` |
| 9 | `div[role="columnheader"]` | `ACTION` | Yes | `page.getByRole('columnheader', { name: 'ACTION' })` |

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
| `button` | `Go to next page` | Disabled | `page.getByRole('button', { name: 'Go to next page' })` |
| `button` | *(unnamed)* | Row action menu trigger (1 per table row; 25 visible buttons); Enabled | `page.getByRole('row').getByRole('button')` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `input[type="text"]` | `ID` | Placeholder: `ID`; id=`:r91:`; Enabled | `page.getByRole('textbox', { name: 'ID' })` |
| `input[type="text"]` | `Leads` | Placeholder: `Leads`; id=`filter-contactid`; Enabled | `page.getByRole('combobox', { name: 'Leads' })` |
| `span[role="spinbutton"]` | `Year` | Group: `Estimation Date`; id=`:r95:-year`; Enabled | `page.getByRole('group', { name: 'Estimation Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `Estimation Date`; id=`:r95:-month`; Enabled | `page.getByRole('group', { name: 'Estimation Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `Estimation Date`; id=`:r95:-day`; Enabled | `page.getByRole('group', { name: 'Estimation Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `Estimation Date`; Enabled | `page.getByRole('group', { name: 'Estimation Date' }).getByRole('button', { name: 'Choose date' })` |
| `span[role="spinbutton"]` | `Year` | Group: `Due Date`; id=`:r9a:-year`; Enabled | `page.getByRole('group', { name: 'Due Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `Due Date`; id=`:r9a:-month`; Enabled | `page.getByRole('group', { name: 'Due Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `Due Date`; id=`:r9a:-day`; Enabled | `page.getByRole('group', { name: 'Due Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `Due Date`; Enabled | `page.getByRole('group', { name: 'Due Date' }).getByRole('button', { name: 'Choose date' })` |
| `div[role="combobox"]` | `Status` | Enabled | `page.getByRole('combobox', { name: 'Status' })` |
| `input[type="text"]` | `User` | Placeholder: `User`; id=`filter-created_by_id`; Enabled | `page.getByRole('combobox', { name: 'User' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:r9k:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `ID` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ID' })` |
| `input[type="checkbox"]` | `LEADS` | Checked; Enabled | `page.getByRole('checkbox', { name: 'LEADS' })` |
| `input[type="checkbox"]` | `TOTAL AMOUNT (INR)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'TOTAL AMOUNT (INR)' })` |
| `input[type="checkbox"]` | `TOTAL AMOUNT (Customer Currency)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'TOTAL AMOUNT (Customer Currency)' })` |
| `input[type="checkbox"]` | `ESTIMATE DATE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ESTIMATE DATE' })` |
| `input[type="checkbox"]` | `DUE DATE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'DUE DATE' })` |
| `input[type="checkbox"]` | `STATUS` | Checked; Enabled | `page.getByRole('checkbox', { name: 'STATUS' })` |
| `input[type="checkbox"]` | `CREATED BY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CREATED BY' })` |
| `input[type="checkbox"]` | `Show/Hide All` | Checked; Enabled | `page.getByRole('checkbox', { name: 'Show/Hide All' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |

### 3. Row Action Menu (Row action button in ACTION column)
- `menuitem` `"View"` — `page.getByRole('menuitem', { name: 'View' })`
- `menuitem` `"Edit"` — `page.getByRole('menuitem', { name: 'Edit' })`
- `menuitem` `"Delete"` — `page.getByRole('menuitem', { name: 'Delete' })`

---

## Confirmation Dialogs (Inspected Only)
- **Delete Confirmation (`[role="dialog"]`)**
  - **Visible Text:** `Delete Confirmation` / `Are you sure you want to delete this Sales Estimate ?` / `Yes` / `No`
  - `button` `"Yes"` *(destructive confirm — NOT clicked)* — `page.getByRole('button', { name: 'Yes' })`
  - `button` `"No"` *(safe dismiss — clicked)* — `page.getByRole('button', { name: 'No' })`

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*
