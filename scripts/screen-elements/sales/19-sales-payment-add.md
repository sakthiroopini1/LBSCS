# 19 — Sales Payment Add

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/add`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/add`)
- **Page Title:** `Sales Payment | LBSCS`
- **JSON:** [19-sales-payment-add.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/sales/19-sales-payment-add.json)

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
| 29 | `h6` | 6 | `Sales Payment Add` | `page.getByRole('heading', { name: 'Sales Payment Add' })` |
| 30 | `h6` | 6 | `Voucher Code` | `page.getByRole('heading', { name: 'Voucher Code' })` |
| 31 | `h6` | 6 | `Accounts*` | `page.getByRole('heading', { name: 'Accounts*' })` |
| 32 | `h6` | 6 | `Customer Name *` | `page.getByRole('heading', { name: 'Customer Name *' })` |
| 33 | `h6` | 6 | `Currency*` | `page.getByRole('heading', { name: 'Currency*' })` |
| 34 | `h6` | 6 | `Payment Date *` | `page.getByRole('heading', { name: 'Payment Date *' })` |
| 35 | `h6` | 6 | `Payment Mode*` | `page.getByRole('heading', { name: 'Payment Mode*' })` |
| 36 | `h6` | 6 | `Amount *` | `page.getByRole('heading', { name: 'Amount *' })` |
| 37 | `h6` | 6 | `Prefix` | `page.getByRole('heading', { name: 'Prefix' })` |
| 38 | `h6` | 6 | `Category` | `page.getByRole('heading', { name: 'Category' })` |
| 39 | `h6` | 6 | `Comments` | `page.getByRole('heading', { name: 'Comments' })` |
| 40 | `h6` | 6 | `Pending Sales Order` | `page.getByRole('heading', { name: 'Pending Sales Order' })` |

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `th[role="columnheader"]` | `Sales Order Date` | No | `page.getByRole('columnheader', { name: 'Sales Order Date' })` |
| 2 | `th[role="columnheader"]` | `Code` | No | `page.getByRole('columnheader', { name: 'Code' })` |
| 3 | `th[role="columnheader"]` | `Amount` | No | `page.getByRole('columnheader', { name: 'Amount' })` |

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
| `button` | `BACK` | Enabled | `page.getByRole('button', { name: 'BACK' })` |
| `input[type="text"]` | `Voucher Code` | Placeholder: `Voucher Code`; id=`text-field-voucherCode`; Enabled | `page.getByRole('textbox', { name: 'Voucher Code' })` |
| `div[role="combobox"]` | `Select` | Disabled | `page.getByRole('combobox', { name: 'Select' })` |
| `input[type="text"]` | *(unnamed)* | id=`autocomplete-customer_id`; Enabled | `page.getByRole('combobox')` |
| `div[role="combobox"]` | `Select` | Enabled | `page.getByRole('combobox', { name: 'Select' })` |
| `span[role="spinbutton"]` | `Year` | id=`:r1hm:-year`; Enabled | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | id=`:r1hm:-month`; Enabled | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | id=`:r1hm:-day`; Enabled | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Enabled | `page.getByRole('button', { name: 'Choose date' })` |
| `div[role="combobox"]` | `Select` | Enabled | `page.getByRole('combobox', { name: 'Select' })` |
| `input[type="number"]` | `Amount` | Placeholder: `Amount`; id=`text-field-amount`; Enabled | `page.getByRole('spinbutton', { name: 'Amount' })` |
| `div[role="combobox"]` | `Select` | Enabled | `page.getByRole('combobox', { name: 'Select' })` |
| `div[role="combobox"]` | `Select` | Enabled | `page.getByRole('combobox', { name: 'Select' })` |
| `textarea[role="textbox"]` | `Comments` | Placeholder: `Comments`; id=`text-field-comments`; Enabled | `page.getByRole('textbox', { name: 'Comments' })` |
| `button` | `RESET` | Enabled | `page.getByRole('button', { name: 'RESET' })` |
| `button` | `SAVE` | Enabled | `page.getByRole('button', { name: 'SAVE' })` |

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*
