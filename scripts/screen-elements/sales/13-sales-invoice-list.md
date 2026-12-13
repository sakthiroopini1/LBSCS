# 13 — Sales Invoice List

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/list/page/1`)
- **Page Title:** `Sales Invoice | LBSCS`
- **Breadcrumb Text:** `Sales Invoice`
- **JSON:** [13-sales-invoice-list.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/sales/13-sales-invoice-list.json)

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
| 1 | `div[role="columnheader"]` | *(empty)* | Yes | `page.getByRole('columnheader')` |
| 2 | `div[role="columnheader"]` | `INVOICE NO` | Yes | `page.getByRole('columnheader', { name: 'INVOICE NO' })` |
| 3 | `div[role="columnheader"]` | `COMPANY` | Yes | `page.getByRole('columnheader', { name: 'COMPANY' })` |
| 4 | `div[role="columnheader"]` | `CUSTOMER` | Yes | `page.getByRole('columnheader', { name: 'CUSTOMER' })` |
| 5 | `div[role="columnheader"]` | `AREA` | Yes | `page.getByRole('columnheader', { name: 'AREA' })` |
| 6 | `div[role="columnheader"]` | `TAG` | Yes | `page.getByRole('columnheader', { name: 'TAG' })` |
| 7 | `div[role="columnheader"]` | `TOTAL (INR)` | Yes | `page.getByRole('columnheader', { name: 'TOTAL (INR)' })` |
| 8 | `div[role="columnheader"]` | `PAID (INR)` | Yes | `page.getByRole('columnheader', { name: 'PAID (INR)' })` |
| 9 | `div[role="columnheader"]` | `PAID BY CREDIT NOTE (INR)` | Yes | `page.getByRole('columnheader', { name: 'PAID BY CREDIT NOTE (INR)' })` |
| 10 | `div[role="columnheader"]` | `TOTAL (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'TOTAL (Customer Currency)' })` |
| 11 | `div[role="columnheader"]` | `PAID (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'PAID (Customer Currency)' })` |
| 12 | `div[role="columnheader"]` | `PAID BY CREDIT NOTE (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'PAID BY CREDIT NOTE (Customer Currency)' })` |
| 13 | `div[role="columnheader"]` | `INVOICE DATE` | Yes | `page.getByRole('columnheader', { name: 'INVOICE DATE' })` |
| 14 | `div[role="columnheader"]` | `DUE DATE` | Yes | `page.getByRole('columnheader', { name: 'DUE DATE' })` |
| 15 | `div[role="columnheader"]` | `STATUS` | Yes | `page.getByRole('columnheader', { name: 'STATUS' })` |
| 16 | `div[role="columnheader"]` | `DELIVERY PERSON` | Yes | `page.getByRole('columnheader', { name: 'DELIVERY PERSON' })` |
| 17 | `div[role="columnheader"]` | `DELIVERY STATUS` | Yes | `page.getByRole('columnheader', { name: 'DELIVERY STATUS' })` |
| 18 | `div[role="columnheader"]` | `COST CENTER` | Yes | `page.getByRole('columnheader', { name: 'COST CENTER' })` |
| 19 | `div[role="columnheader"]` | `CREATED BY` | Yes | `page.getByRole('columnheader', { name: 'CREATED BY' })` |
| 20 | `div[role="columnheader"]` | `ACTION` | Yes | `page.getByRole('columnheader', { name: 'ACTION' })` |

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
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `input[type="checkbox"]` | `Select row` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Select row' })` |
| `div[role="combobox"]` | `50` | Enabled | `page.getByRole('combobox', { name: '50' })` |
| `button` | `Go to previous page` | Disabled | `page.getByRole('button', { name: 'Go to previous page' })` |
| `button` | `page 1` | Enabled | `page.getByRole('button', { name: 'page 1' })` |
| `button` | `Go to next page` | Disabled | `page.getByRole('button', { name: 'Go to next page' })` |
| `button` | *(unnamed)* | Row action menu trigger (1 per table row; 43 visible buttons); Enabled | `page.getByRole('row').getByRole('button')` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `input[type="text"]` | `Invoice No` | Placeholder: `Invoice No`; id=`:r11b:`; Enabled | `page.getByRole('textbox', { name: 'Invoice No' })` |
| `input[type="text"]` | `Customer Name` | Placeholder: `Customer Name`; id=`filter-customerid`; Enabled | `page.getByRole('combobox', { name: 'Customer Name' })` |
| `span[role="spinbutton"]` | `Year` | Group: `Invoice Date`; id=`:r11f:-year`; Enabled | `page.getByRole('group', { name: 'Invoice Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `Invoice Date`; id=`:r11f:-month`; Enabled | `page.getByRole('group', { name: 'Invoice Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `Invoice Date`; id=`:r11f:-day`; Enabled | `page.getByRole('group', { name: 'Invoice Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `Invoice Date`; Enabled | `page.getByRole('group', { name: 'Invoice Date' }).getByRole('button', { name: 'Choose date' })` |
| `span[role="spinbutton"]` | `Year` | Group: `Due Date`; id=`:r11k:-year`; Enabled | `page.getByRole('group', { name: 'Due Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `Due Date`; id=`:r11k:-month`; Enabled | `page.getByRole('group', { name: 'Due Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `Due Date`; id=`:r11k:-day`; Enabled | `page.getByRole('group', { name: 'Due Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `Due Date`; Enabled | `page.getByRole('group', { name: 'Due Date' }).getByRole('button', { name: 'Choose date' })` |
| `div[role="combobox"]` | `Status` | Enabled | `page.getByRole('combobox', { name: 'Status' })` |
| `input[type="text"]` | `User` | Placeholder: `User`; id=`filter-created_by_id`; Enabled | `page.getByRole('combobox', { name: 'User' })` |
| `input[type="text"]` | `Delivery Person` | Placeholder: `Delivery Person`; id=`filter-delivery_person_id`; Enabled | `page.getByRole('combobox', { name: 'Delivery Person' })` |
| `div[role="combobox"]` | `Delivery Status` | Enabled | `page.getByRole('combobox', { name: 'Delivery Status' })` |
| `div[role="combobox"]` | `Cost Center` | Enabled | `page.getByRole('combobox', { name: 'Cost Center' })` |
| `input[type="text"]` | `Sales Person` | Placeholder: `Sales Person`; id=`filter-sales_person_id`; Enabled | `page.getByRole('combobox', { name: 'Sales Person' })` |
| `input[type="text"]` | `Area` | Placeholder: `Area`; id=`filter-area_id`; Enabled | `page.getByRole('combobox', { name: 'Area' })` |
| `input[type="text"]` | `Tag` | Placeholder: `Tag`; id=`filter-tag_id`; Enabled | `page.getByRole('combobox', { name: 'Tag' })` |
| `button` | `▼` | Enabled | `page.getByRole('button', { name: '▼' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:r129:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `CHECK BOX` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CHECK BOX' })` |
| `input[type="checkbox"]` | `INVOICE NO` | Checked; Enabled | `page.getByRole('checkbox', { name: 'INVOICE NO' })` |
| `input[type="checkbox"]` | `COMPANY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'COMPANY' })` |
| `input[type="checkbox"]` | `CUSTOMER` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CUSTOMER' })` |
| `input[type="checkbox"]` | `AREA` | Checked; Enabled | `page.getByRole('checkbox', { name: 'AREA' })` |
| `input[type="checkbox"]` | `TAG` | Checked; Enabled | `page.getByRole('checkbox', { name: 'TAG' })` |
| `input[type="checkbox"]` | `TOTAL (INR)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'TOTAL (INR)' })` |
| `input[type="checkbox"]` | `PAID (INR)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PAID (INR)' })` |
| `input[type="checkbox"]` | `PAID BY CREDIT NOTE (INR)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PAID BY CREDIT NOTE (INR)' })` |
| `input[type="checkbox"]` | `TOTAL (Customer Currency)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'TOTAL (Customer Currency)' })` |
| `input[type="checkbox"]` | `PAID (Customer Currency)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PAID (Customer Currency)' })` |
| `input[type="checkbox"]` | `PAID BY CREDIT NOTE (Customer Currency)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PAID BY CREDIT NOTE (Customer Currency)' })` |
| `input[type="checkbox"]` | `INVOICE DATE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'INVOICE DATE' })` |
| `input[type="checkbox"]` | `DUE DATE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'DUE DATE' })` |
| `input[type="checkbox"]` | `STATUS` | Checked; Enabled | `page.getByRole('checkbox', { name: 'STATUS' })` |
| `input[type="checkbox"]` | `DELIVERY PERSON` | Checked; Enabled | `page.getByRole('checkbox', { name: 'DELIVERY PERSON' })` |
| `input[type="checkbox"]` | `DELIVERY STATUS` | Checked; Enabled | `page.getByRole('checkbox', { name: 'DELIVERY STATUS' })` |
| `input[type="checkbox"]` | `COST CENTER` | Checked; Enabled | `page.getByRole('checkbox', { name: 'COST CENTER' })` |
| `input[type="checkbox"]` | `CREATED BY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CREATED BY' })` |
| `input[type="checkbox"]` | `Show/Hide All` | Checked; Enabled | `page.getByRole('checkbox', { name: 'Show/Hide All' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |

### 3. Row Action Menu (Row action button in ACTION column)
- `menuitem` `"View"` — `page.getByRole('menuitem', { name: 'View' })`
- `menuitem` `"Edit"` — `page.getByRole('menuitem', { name: 'Edit' })`
- `menuitem` `"Duplicate"` — `page.getByRole('menuitem', { name: 'Duplicate' })`
- `menuitem` `"Delete"` — `page.getByRole('menuitem', { name: 'Delete' })`

---

## Confirmation Dialogs (Inspected Only)
- **Delete Confirmation (`[role="dialog"]`)**
  - **Visible Text:** `Delete Confirmation` / `Are you sure you want to delete this Sales Invoice ?` / `Yes` / `No`
  - `button` `"Yes"` *(destructive confirm — NOT clicked)* — `page.getByRole('button', { name: 'Yes' })`
  - `button` `"No"` *(safe dismiss — clicked)* — `page.getByRole('button', { name: 'No' })`

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*
