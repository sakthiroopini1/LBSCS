# 03 — Stock Adjustment Add

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/inventory/stockadjustment/1/add`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/inventory/stockadjustment/1/add`)
- **Page Title:** `LBSCS`
- **JSON:** [03-stock-adjustment-add.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/inventory/03-stock-adjustment-add.json)

---

## Headings
| # | Tag / Role | Level | Text | Suggested Locator |
|---|---|---|---|---|
| 1 | `h6` | 6 | `Stock Adjustment Add` | `page.getByRole('heading', { name: 'Stock Adjustment Add' })` |
| 2 | `h6` | 6 | `Date` | `page.getByRole('heading', { name: 'Date' })` |
| 3 | `h6` | 6 | `Item Table` | `page.getByRole('heading', { name: 'Item Table' })` |

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `th[role="columnheader"]` | `Item Table` | No | `page.getByRole('columnheader', { name: 'Item Table' })` |
| 2 | `th[role="columnheader"]` | `SL.NO` | No | `page.getByRole('columnheader', { name: 'SL.NO' })` |
| 3 | `th[role="columnheader"]` | `COST CENTER` | No | `page.getByRole('columnheader', { name: 'COST CENTER' })` |
| 4 | `th[role="columnheader"]` | `PRODUCT NAME` | No | `page.getByRole('columnheader', { name: 'PRODUCT NAME' })` |
| 5 | `th[role="columnheader"]` | `SKU` | No | `page.getByRole('columnheader', { name: 'SKU' })` |
| 6 | `th[role="columnheader"]` | `UOM` | No | `page.getByRole('columnheader', { name: 'UOM' })` |
| 7 | `th[role="columnheader"]` | `QTY` | No | `page.getByRole('columnheader', { name: 'QTY' })` |
| 8 | `th[role="columnheader"]` | *(empty)* | No | `page.getByRole('columnheader')` |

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
| `span[role="spinbutton"]` | `Year` | id=`:rls:-year`; Enabled | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | id=`:rls:-month`; Enabled | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | id=`:rls:-day`; Enabled | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Enabled | `page.getByRole('button', { name: 'Choose date' })` |
| `div[role="combobox"]` | `Sivakasi` | Enabled | `page.getByRole('combobox', { name: 'Sivakasi' })` |
| `input[type="text"]` | `Product Name` | Placeholder: `Product Name`; id=`autocomplete-product_name`; Enabled | `page.getByRole('combobox', { name: 'Product Name' })` |
| `input[type="text"]` | `Sku` | Placeholder: `Sku`; id=`:rm3:`; Enabled | `page.getByRole('textbox', { name: 'Sku' })` |
| `div[role="combobox"]` | `UOM` | Disabled | `page.getByRole('combobox', { name: 'UOM' })` |
| `input[type="number"]` | `Qty` | Placeholder: `Qty`; id=`:rm5:`; Enabled | `page.getByRole('spinbutton', { name: 'Qty' })` |
| `button` | `+ Add More` | Enabled | `page.getByRole('button', { name: '+ Add More' })` |
| `button` | `RESET` | Enabled | `page.getByRole('button', { name: 'RESET' })` |
| `button` | `SAVE` | Enabled | `page.getByRole('button', { name: 'SAVE' })` |
| `button` | *(unnamed)* | Row action menu trigger (1 per table row; 1 visible buttons); Enabled | `page.getByRole('row').getByRole('button')` |

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*
