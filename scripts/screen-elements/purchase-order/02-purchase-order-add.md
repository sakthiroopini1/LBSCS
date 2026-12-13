# 02 — Purchase Order Add

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/add`
- **Page Title:** `Purchase | LBSCS`
- **JSON:** [02-purchase-order-add.json](file:///c:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/02-purchase-order-add.json)

---

## Headings
| # | Tag | Level | Text | Suggested Locator |
|---|---|---|---|---|
| 1 | `h6` | 6 | `Purchase Order Add` | `page.getByRole('heading', { name: 'Purchase Order Add' })` |
| 2 | `h6` | 6 | `Bill From *` | `page.getByRole('heading', { name: 'Bill From *' })` |
| 3 | `h6` | 6 | `Prefix` | `page.getByRole('heading', { name: 'Prefix' })` |
| 4 | `h6` | 6 | `Date *` | `page.getByRole('heading', { name: 'Date *' })` |
| 5 | `h6` | 6 | `Address` | `page.getByRole('heading', { name: 'Address' })` |
| 6 | `h6` | 6 | `Payment Terms` | `page.getByRole('heading', { name: 'Payment Terms' })` |
| 7 | `h6` | 6 | `Tax No` | `page.getByRole('heading', { name: 'Tax No' })` |

---

## Table Headers
| # | Tag / Role | Text | Notes | Suggested Locator |
|---|---|---|---|---|
| 1 | `th[role="columnheader"]` | *(empty — contains `expand all` button)* | Expand/collapse header | `page.getByRole('columnheader', { name: 'expand all' })` |
| 2 | `th[role="columnheader"]` | `NAME` | — | `page.getByRole('columnheader', { name: 'NAME' })` |
| 3 | `th[role="columnheader"]` | `UOM` | — | `page.getByRole('columnheader', { name: 'UOM' })` |
| 4 | `th[role="columnheader"]` | `PRICE` | — | `page.getByRole('columnheader', { name: 'PRICE' })` |
| 5 | `th[role="columnheader"]` | `QTY` | — | `page.getByRole('columnheader', { name: 'QTY' })` |
| 6 | `th[role="columnheader"]` | `DISCOUNT` | — | `page.getByRole('columnheader', { name: 'DISCOUNT' })` |
| 7 | `th[role="columnheader"]` | `DISC.AMOUNT` | — | `page.getByRole('columnheader', { name: 'DISC.AMOUNT' })` |
| 8 | `th[role="columnheader"]` | `ROW TOTAL` | — | `page.getByRole('columnheader', { name: 'ROW TOTAL' })` |

---

## Interactive Controls

### Global Header
| Tag / Role | Name | State | Suggested Locator |
|---|---|---|---|
| `button` | `open drawer` | Enabled | `page.getByRole('button', { name: 'open drawer' })` |
| `button` | `open more menu` | Enabled | `page.getByRole('button', { name: 'open more menu' })` |

### Main Content — Header & Form Fields
| Tag / Role / Type | Name / Label | Attributes / State | Suggested Locator |
|---|---|---|---|
| `button` | `BACK` | Enabled | `page.getByRole('button', { name: 'BACK' })` |
| `input[role="combobox"]` | `Vendor Details...` | `id="autocomplete-customer_id"`, placeholder `Vendor Details...` | `page.getByRole('combobox', { name: 'Vendor Details...' })` |
| `div[role="combobox"]` | `Po Number` | Prefix dropdown | `page.getByRole('combobox', { name: 'Po Number' })` |
| `span[role="spinbutton"]` | `Year` | `id=":r3k:-year"` (`Date *`) | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | `id=":r3k:-month"` (`Date *`) | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | `id=":r3k:-day"` (`Date *`) | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date, selected date is Dec 8, 2026` | Calendar trigger | `page.getByRole('button', { name: /Choose date/ })` |
| `textarea` | `Contact Details...` | `id="text-field-customer_address"`, placeholder `Contact Details...` | `page.getByRole('textbox', { name: 'Contact Details...' })` |
| `div[role="combobox"]` | `Due On Receipt days` | Payment Terms dropdown | `page.getByRole('combobox', { name: 'Due On Receipt days' })` |
| `input[type="checkbox"]` | `Is Flatted Discount` | Unchecked (`false`) | `page.getByRole('checkbox', { name: 'Is Flatted Discount' })` |
| `input[type="text"]` | `Tax No` | `id="text-field-gst_no"`, placeholder `Tax No`, **Disabled** | `page.getByRole('textbox', { name: 'Tax No' })` |

### Main Content — Line Items Table & Totals / Actions
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | `expand all` | Table header | `page.getByRole('button', { name: 'expand all' })` |
| `button` | `expand row` | Row 1 (toggles to `collapse row`) | `page.getByRole('button', { name: 'expand row' })` |
| `input[role="combobox"]` | `Search item...` | `id="autocomplete-item"` (`NAME`) | `page.getByRole('combobox', { name: 'Search item...' })` |
| `input[role="combobox"]` | `Unit` | `id="autocomplete-id"` (`UOM`) | `page.getByRole('combobox', { name: 'Unit' })` |
| `input[type="text"]` | *(unnamed)* | `PRICE` cell (`value="0"`, `id=":r49:"`) | `page.locator('table tbody tr').first().locator('td').nth(3).getByRole('textbox')` |
| `input[type="text"]` | *(unnamed)* | `QTY` cell (`id=":r4a:"`) | `page.locator('table tbody tr').first().locator('td').nth(4).getByRole('textbox')` |
| `div[role="combobox"]` | `%` | `DISCOUNT` type dropdown | `page.getByRole('combobox', { name: '%' })` |
| `input[type="text"]` | *(unnamed)* | `DISCOUNT` value (`value="0"`, `id=":r4c:"`) | `page.locator('table tbody tr').first().locator('td').nth(5).getByRole('textbox')` |
| `button` | *(unnamed)* | Table scroll/nav button 1 (enabled) | `page.locator('table ~ div button').nth(0)` |
| `button` | *(unnamed)* | Table scroll/nav button 2 (**disabled**) | `page.locator('table ~ div button').nth(1)` |
| `button` | `+ Add More` | Add line item row | `page.getByRole('button', { name: '+ Add More' })` |
| `input[type="number"]` | *(unnamed)* | `Round off:` spinbutton (`value="0.00"`, `id=":r3v:"`) | `page.locator('input[type="number"]').first()` |
| `button` | `RESET` | Form reset | `page.getByRole('button', { name: 'RESET' })` |
| `button` | `SAVE` | Form submit | `page.getByRole('button', { name: 'SAVE' })` |

---

## Toasts / Alerts
- *None observed.*
