# 01 — Customer List

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/customer/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/customer/list/page/1`)
- **Page Title:** `Customer | LBSCS`
- **Breadcrumb Text:** `Customer Result Based On Active: Active`
- **JSON:** [01-customer-list.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/sales/01-customer-list.json)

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
| 8 | `h6` | 6 | `Purchase` | `page.getByRole('heading', { name: 'Purchase' })` |
| 9 | `h6` | 6 | `Bank & Cash` | `page.getByRole('heading', { name: 'Bank & Cash' })` |
| 10 | `h6` | 6 | `Accounts` | `page.getByRole('heading', { name: 'Accounts' })` |
| 11 | `h6` | 6 | `Human Resource` | `page.getByRole('heading', { name: 'Human Resource' })` |
| 12 | `h6` | 6 | `Distributor` | `page.getByRole('heading', { name: 'Distributor' })` |
| 13 | `h6` | 6 | `Inventory` | `page.getByRole('heading', { name: 'Inventory' })` |
| 14 | `h6` | 6 | `Products & Services` | `page.getByRole('heading', { name: 'Products & Services' })` |
| 15 | `h6` | 6 | `Master` | `page.getByRole('heading', { name: 'Master' })` |
| 16 | `h6` | 6 | `Utilities` | `page.getByRole('heading', { name: 'Utilities' })` |
| 17 | `h6` | 6 | `Reports` | `page.getByRole('heading', { name: 'Reports' })` |
| 18 | `h6` | 6 | `Change Password` | `page.getByRole('heading', { name: 'Change Password' })` |

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `div[role="columnheader"]` | `ID` | Yes | `page.getByRole('columnheader', { name: 'ID' })` |
| 2 | `div[role="columnheader"]` | `CODE` | Yes | `page.getByRole('columnheader', { name: 'CODE' })` |
| 3 | `div[role="columnheader"]` | `NAME` | Yes | `page.getByRole('columnheader', { name: 'NAME' })` |
| 4 | `div[role="columnheader"]` | `COMPANY NAME` | Yes | `page.getByRole('columnheader', { name: 'COMPANY NAME' })` |
| 5 | `div[role="columnheader"]` | `EMAIL` | Yes | `page.getByRole('columnheader', { name: 'EMAIL' })` |
| 6 | `div[role="columnheader"]` | `PHONE` | Yes | `page.getByRole('columnheader', { name: 'PHONE' })` |
| 7 | `div[role="columnheader"]` | `LEVEL` | Yes | `page.getByRole('columnheader', { name: 'LEVEL' })` |
| 8 | `div[role="columnheader"]` | `CITY` | Yes | `page.getByRole('columnheader', { name: 'CITY' })` |
| 9 | `div[role="columnheader"]` | `AREA` | Yes | `page.getByRole('columnheader', { name: 'AREA' })` |
| 10 | `div[role="columnheader"]` | `ACTION` | Yes | `page.getByRole('columnheader', { name: 'ACTION' })` |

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
| `button` | `CSV` | Enabled | `page.getByRole('button', { name: 'CSV' })` |
| `div[role="combobox"]` | `50` | Enabled | `page.getByRole('combobox', { name: '50' })` |
| `button` | `Go to previous page` | Disabled | `page.getByRole('button', { name: 'Go to previous page' })` |
| `button` | `page 1` | Enabled | `page.getByRole('button', { name: 'page 1' })` |
| `button` | `Go to next page` | Disabled | `page.getByRole('button', { name: 'Go to next page' })` |
| `button` | *(unnamed)* | Row action menu trigger (1 per table row; 29 visible buttons); Enabled | `page.getByRole('row').getByRole('button')` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `input[type="text"]` | `Customer Name` | Placeholder: `Customer Name`; id=`:r3j:`; Enabled | `page.getByRole('textbox', { name: 'Customer Name' })` |
| `input[type="text"]` | `Company Name` | Placeholder: `Company Name`; id=`:r3k:`; Enabled | `page.getByRole('textbox', { name: 'Company Name' })` |
| `div[role="combobox"]` | `All` | Enabled | `page.getByRole('combobox', { name: 'All' })` |
| `input[type="text"]` | `Email` | Placeholder: `Email`; id=`:r3m:`; Enabled | `page.getByRole('textbox', { name: 'Email' })` |
| `input[type="text"]` | `Phone` | Placeholder: `Phone`; id=`:r3n:`; Enabled | `page.getByRole('textbox', { name: 'Phone' })` |
| `div[role="combobox"]` | `Active` | Enabled | `page.getByRole('combobox', { name: 'Active' })` |
| `input[type="text"]` | `Select City` | Placeholder: `Select  City`; id=`filter-city_id`; Enabled | `page.getByRole('combobox', { name: 'Select City' })` |
| `input[type="text"]` | `Select Area` | Placeholder: `Select Area`; id=`filter-area_id`; Enabled | `page.getByRole('combobox', { name: 'Select Area' })` |
| `button` | `▼` | Enabled | `page.getByRole('button', { name: '▼' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:r41:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `ID` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ID' })` |
| `input[type="checkbox"]` | `CODE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CODE' })` |
| `input[type="checkbox"]` | `NAME` | Checked; Enabled | `page.getByRole('checkbox', { name: 'NAME' })` |
| `input[type="checkbox"]` | `COMPANY NAME` | Checked; Enabled | `page.getByRole('checkbox', { name: 'COMPANY NAME' })` |
| `input[type="checkbox"]` | `EMAIL` | Checked; Enabled | `page.getByRole('checkbox', { name: 'EMAIL' })` |
| `input[type="checkbox"]` | `PHONE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PHONE' })` |
| `input[type="checkbox"]` | `LEVEL` | Checked; Enabled | `page.getByRole('checkbox', { name: 'LEVEL' })` |
| `input[type="checkbox"]` | `CITY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CITY' })` |
| `input[type="checkbox"]` | `AREA` | Checked; Enabled | `page.getByRole('checkbox', { name: 'AREA' })` |
| `input[type="checkbox"]` | `ACTION` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ACTION' })` |
| `input[type="checkbox"]` | `Show/Hide All` | Checked; Enabled | `page.getByRole('checkbox', { name: 'Show/Hide All' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |

### 3. Row Action Menu (Row action button in ACTION column)
- `menuitem` `"View"` — `page.getByRole('menuitem', { name: 'View' })`
- `menuitem` `"Edit"` — `page.getByRole('menuitem', { name: 'Edit' })`
- `menuitem` `"Delete"` — `page.getByRole('menuitem', { name: 'Delete' })`

---

## Confirmation Dialogs (Inspected Only)
- **Delete Confirmation (`[role="dialog"]`)**
  - **Visible Text:** `Delete Confirmation` / `Are you sure you want to delete this Customer ?` / `Yes` / `No`
  - `button` `"Yes"` *(destructive confirm — NOT clicked)* — `page.getByRole('button', { name: 'Yes' })`
  - `button` `"No"` *(safe dismiss — clicked)* — `page.getByRole('button', { name: 'No' })`

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*
