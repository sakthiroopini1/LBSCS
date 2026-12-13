# 07 — Sales Estimate Edit

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/18`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/18`)
- **Page Title:** `Sales Estimate | LBSCS`
- **JSON:** [07-sales-estimate-edit.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/sales/07-sales-estimate-edit.json)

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
| 29 | `h6` | 6 | `Sales Estimate Edit` | `page.getByRole('heading', { name: 'Sales Estimate Edit' })` |
| 30 | `h6` | 6 | `Bill To *` | `page.getByRole('heading', { name: 'Bill To *' })` |
| 31 | `h6` | 6 | `Estimate Prefix` | `page.getByRole('heading', { name: 'Estimate Prefix' })` |
| 32 | `h6` | 6 | `DATE *` | `page.getByRole('heading', { name: 'DATE *' })` |
| 33 | `h6` | 6 | `Address` | `page.getByRole('heading', { name: 'Address' })` |
| 34 | `h6` | 6 | `Due Date *` | `page.getByRole('heading', { name: 'Due Date *' })` |
| 35 | `h6` | 6 | `Expiry date` | `page.getByRole('heading', { name: 'Expiry date' })` |
| 36 | `h6` | 6 | `Insurance %` | `page.getByRole('heading', { name: 'Insurance %' })` |
| 37 | `h6` | 6 | `Insurance Charge` | `page.getByRole('heading', { name: 'Insurance Charge' })` |
| 38 | `h6` | 6 | `Packing %` | `page.getByRole('heading', { name: 'Packing %' })` |
| 39 | `h6` | 6 | `Packing Charge` | `page.getByRole('heading', { name: 'Packing Charge' })` |
| 40 | `h6` | 6 | `Sales Person Name` | `page.getByRole('heading', { name: 'Sales Person Name' })` |
| 41 | `h6` | 6 | `Cost Center*` | `page.getByRole('heading', { name: 'Cost Center*' })` |
| 42 | `h6` | 6 | `Status` | `page.getByRole('heading', { name: 'Status' })` |

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `th[role="columnheader"]` | *(Contains 'expand all' button)* | No | `page.getByRole('columnheader', { name: 'expand all' })` |
| 2 | `th[role="columnheader"]` | `NAME` | No | `page.getByRole('columnheader', { name: 'NAME' })` |
| 3 | `th[role="columnheader"]` | `UOM` | No | `page.getByRole('columnheader', { name: 'UOM' })` |
| 4 | `th[role="columnheader"]` | `PRICE` | No | `page.getByRole('columnheader', { name: 'PRICE' })` |
| 5 | `th[role="columnheader"]` | `QTY` | No | `page.getByRole('columnheader', { name: 'QTY' })` |
| 6 | `th[role="columnheader"]` | `DISCOUNT` | No | `page.getByRole('columnheader', { name: 'DISCOUNT' })` |
| 7 | `th[role="columnheader"]` | `DISC.AMOUNT` | No | `page.getByRole('columnheader', { name: 'DISC.AMOUNT' })` |
| 8 | `th[role="columnheader"]` | `ROW TOTAL` | No | `page.getByRole('columnheader', { name: 'ROW TOTAL' })` |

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
| `input[type="text"]` | *(unnamed)* | id=`autocomplete-contact_id`; Enabled | `page.getByRole('combobox')` |
| `div[role="combobox"]` | `FW/20` | Enabled | `page.getByRole('combobox', { name: 'FW/20' })` |
| `span[role="spinbutton"]` | `Year` | id=`:rbf:-year`; Enabled | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | id=`:rbf:-month`; Enabled | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | id=`:rbf:-day`; Enabled | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date, selected date is Nov 6, 2026` | Enabled | `page.getByRole('button', { name: 'Choose date, selected date is Nov 6, 2026' })` |
| `textarea[role="textbox"]` | `Contact Details` | Placeholder: `Contact Details`; id=`text-field-customer_address`; Enabled | `page.getByRole('textbox', { name: 'Contact Details' })` |
| `span[role="spinbutton"]` | `Year` | id=`:rbl:-year`; Enabled | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | id=`:rbl:-month`; Enabled | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | id=`:rbl:-day`; Enabled | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date, selected date is Dec 6, 2026` | Enabled | `page.getByRole('button', { name: 'Choose date, selected date is Dec 6, 2026' })` |
| `span[role="spinbutton"]` | `Year` | id=`:rbq:-year`; Enabled | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | id=`:rbq:-month`; Enabled | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | id=`:rbq:-day`; Enabled | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date, selected date is Nov 14, 2026` | Enabled | `page.getByRole('button', { name: 'Choose date, selected date is Nov 14, 2026' })` |
| `input[type="number"]` | *(unnamed)* | id=`text-field-insurance_percentage`; Enabled | `page.getByRole('spinbutton')` |
| `input[type="number"]` | *(unnamed)* | id=`text-field-insurance_charge`; Disabled | `page.getByRole('spinbutton')` |
| `input[type="number"]` | *(unnamed)* | id=`text-field-packing_percentage`; Enabled | `page.getByRole('spinbutton')` |
| `input[type="number"]` | *(unnamed)* | id=`text-field-packing_charge`; Disabled | `page.getByRole('spinbutton')` |
| `input[type="text"]` | *(unnamed)* | id=`autocomplete-sales_person_id`; Enabled | `page.getByRole('combobox')` |
| `div[role="combobox"]` | `Sivakasi` | Enabled | `page.getByRole('combobox', { name: 'Sivakasi' })` |
| `div[role="combobox"]` | `Select` | Enabled | `page.getByRole('combobox', { name: 'Select' })` |
| `input[type="checkbox"]` | `Is Flatted Discount` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Is Flatted Discount' })` |
| `button` | `expand all` | Enabled | `page.getByRole('button', { name: 'expand all' })` |
| `button` | `expand row` | Enabled | `page.getByRole('button', { name: 'expand row' })` |
| `input[type="text"]` | `Search item...` | Placeholder: `Search item...`; id=`autocomplete-item`; Enabled | `page.getByRole('combobox', { name: 'Search item...' })` |
| `input[type="text"]` | `Unit` | Placeholder: `Unit`; id=`autocomplete-id`; Enabled | `page.getByRole('combobox', { name: 'Unit' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rcn:`; Enabled | `page.getByRole('textbox')` |
| `input[type="text"]` | *(unnamed)* | id=`:rco:`; Enabled | `page.getByRole('textbox')` |
| `div[role="combobox"]` | `%` | Enabled | `page.getByRole('combobox', { name: '%' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rcq:`; Enabled | `page.getByRole('textbox')` |
| `button` | `expand row` | Enabled | `page.getByRole('button', { name: 'expand row' })` |
| `input[type="text"]` | `Search item...` | Placeholder: `Search item...`; id=`autocomplete-item`; Enabled | `page.getByRole('combobox', { name: 'Search item...' })` |
| `input[type="text"]` | `Unit` | Placeholder: `Unit`; id=`autocomplete-id`; Enabled | `page.getByRole('combobox', { name: 'Unit' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rd0:`; Enabled | `page.getByRole('textbox')` |
| `input[type="text"]` | *(unnamed)* | id=`:rd1:`; Enabled | `page.getByRole('textbox')` |
| `div[role="combobox"]` | `%` | Enabled | `page.getByRole('combobox', { name: '%' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rd3:`; Enabled | `page.getByRole('textbox')` |
| `button` | `expand row` | Enabled | `page.getByRole('button', { name: 'expand row' })` |
| `input[type="text"]` | `Search item...` | Placeholder: `Search item...`; id=`autocomplete-item`; Enabled | `page.getByRole('combobox', { name: 'Search item...' })` |
| `input[type="text"]` | `Unit` | Placeholder: `Unit`; id=`autocomplete-id`; Enabled | `page.getByRole('combobox', { name: 'Unit' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rd9:`; Enabled | `page.getByRole('textbox')` |
| `input[type="text"]` | *(unnamed)* | id=`:rda:`; Enabled | `page.getByRole('textbox')` |
| `div[role="combobox"]` | `%` | Enabled | `page.getByRole('combobox', { name: '%' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rdc:`; Enabled | `page.getByRole('textbox')` |
| `button` | `expand row` | Enabled | `page.getByRole('button', { name: 'expand row' })` |
| `input[type="text"]` | `Search item...` | Placeholder: `Search item...`; id=`autocomplete-item`; Enabled | `page.getByRole('combobox', { name: 'Search item...' })` |
| `input[type="text"]` | `Unit` | Placeholder: `Unit`; id=`autocomplete-id`; Enabled | `page.getByRole('combobox', { name: 'Unit' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rdi:`; Enabled | `page.getByRole('textbox')` |
| `input[type="text"]` | *(unnamed)* | id=`:rdj:`; Enabled | `page.getByRole('textbox')` |
| `div[role="combobox"]` | `%` | Enabled | `page.getByRole('combobox', { name: '%' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rdl:`; Enabled | `page.getByRole('textbox')` |
| `button` | `expand row` | Enabled | `page.getByRole('button', { name: 'expand row' })` |
| `input[type="text"]` | `Search item...` | Placeholder: `Search item...`; id=`autocomplete-item`; Enabled | `page.getByRole('combobox', { name: 'Search item...' })` |
| `input[type="text"]` | `Unit` | Placeholder: `Unit`; id=`autocomplete-id`; Enabled | `page.getByRole('combobox', { name: 'Unit' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rdr:`; Enabled | `page.getByRole('textbox')` |
| `input[type="text"]` | *(unnamed)* | id=`:rds:`; Enabled | `page.getByRole('textbox')` |
| `div[role="combobox"]` | `%` | Enabled | `page.getByRole('combobox', { name: '%' })` |
| `input[type="text"]` | *(unnamed)* | id=`:rdu:`; Enabled | `page.getByRole('textbox')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | *(unnamed)* | Enabled | `page.getByRole('button')` |
| `button` | `+ Add More` | Enabled | `page.getByRole('button', { name: '+ Add More' })` |
| `input[type="number"]` | *(unnamed)* | id=`:rca:`; Enabled | `page.getByRole('spinbutton')` |
| `textarea[role="textbox"]` | `Thanks for your business.` | Placeholder: `Thanks for your business.`; id=`:rcb:`; Enabled | `page.getByRole('textbox', { name: 'Thanks for your business.' })` |
| `button` | `RESET` | Enabled | `page.getByRole('button', { name: 'RESET' })` |
| `button` | `SAVE` | Enabled | `page.getByRole('button', { name: 'SAVE' })` |

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*
