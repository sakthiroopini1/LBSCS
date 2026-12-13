# 07 — Inventory Transit Add

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/inventory/inventorytransit/1/add`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/inventory/inventorytransit/1/add`)
- **Page Title:** `LBSCS`
- **JSON:** [07-inventory-transit-add.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/inventory/07-inventory-transit-add.json)

---

## Headings
| # | Tag / Role | Level | Text | Suggested Locator |
|---|---|---|---|---|
| 1 | `h6` | 6 | `Inventory Transit Add` | `page.getByRole('heading', { name: 'Inventory Transit Add' })` |
| 2 | `h6` | 6 | `Date *` | `page.getByRole('heading', { name: 'Date *' })` |
| 3 | `h6` | 6 | `From Cost Center*` | `page.getByRole('heading', { name: 'From Cost Center*' })` |
| 4 | `h6` | 6 | `Type*` | `page.getByRole('heading', { name: 'Type*' })` |
| 5 | `h6` | 6 | `Comments` | `page.getByRole('heading', { name: 'Comments' })` |

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `th[role="columnheader"]` | `S.No` | No | `page.getByRole('columnheader', { name: 'S.No' })` |
| 2 | `th[role="columnheader"]` | `Name` | No | `page.getByRole('columnheader', { name: 'Name' })` |
| 3 | `th[role="columnheader"]` | `Qty` | No | `page.getByRole('columnheader', { name: 'Qty' })` |
| 4 | `th[role="columnheader"]` | `UOM` | No | `page.getByRole('columnheader', { name: 'UOM' })` |
| 5 | `th[role="columnheader"]` | *(empty)* | No | `page.getByRole('columnheader')` |

---

## Interactive Controls (Initial Screen)

### Global Header
| Tag / Role | Name | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | `open drawer` | Enabled | `page.getByRole('button', { name: 'open drawer' })` |
| `button` | `open more menu` | Enabled | `page.getByRole('button', { name: 'open more menu' })` |

### Main Content
| Tag / Role | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | `BACK` | Enabled | `page.getByRole('button', { name: 'BACK' })` |
| `span[role="spinbutton"]` | `Year` | id=`:rs4:-year`; Enabled | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | id=`:rs4:-month`; Enabled | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | id=`:rs4:-day`; Enabled | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date, selected date is Dec 8, 2026` | Enabled | `page.getByRole('button', { name: 'Choose date, selected date is Dec 8, 2026' })` |
| `div[role="combobox"]` | `Select Cost Center` | Enabled | `page.getByRole('combobox', { name: 'Select Cost Center' })` |
| `div[role="combobox"]` | `Select Type` | Enabled | `page.getByRole('combobox', { name: 'Select Type' })` |
| `textarea[role="textbox"]` | `Comments` | Placeholder: `Comments`; id=`text-field-comments`; Enabled | `page.getByRole('textbox', { name: 'Comments' })` |
| `input[type="text"]` | `Product Name` | Placeholder: `Product Name`; id=`autocomplete-product_name`; Enabled | `page.getByRole('combobox', { name: 'Product Name' })` |
| `input[type="text"]` | `Qty` | Placeholder: `Qty`; id=`text-field-qty`; Enabled | `page.getByRole('textbox', { name: 'Qty' })` |
| `input[type="text"]` | `Uom Details...` | Placeholder: `Uom Details...`; id=`autocomplete-uom_id`; Enabled | `page.getByRole('combobox', { name: 'Uom Details...' })` |
| `button` | `Add More` | Enabled | `page.getByRole('button', { name: 'Add More' })` |
| `button` | `RESET` | Enabled | `page.getByRole('button', { name: 'RESET' })` |
| `button` | `SAVE` | Enabled | `page.getByRole('button', { name: 'SAVE' })` |
| `button` | *(unnamed)* | Row action menu trigger (1 per table row; 1 visible buttons); Enabled | `page.getByRole('row').getByRole('button')` |

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*
