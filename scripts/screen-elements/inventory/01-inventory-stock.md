# 01 — Inventory Stock

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1`)
- **Page Title:** `Inventory Stock | LBSCS`
- **Breadcrumb Text:** `Inventory Stock`
- **JSON:** [01-inventory-stock.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/inventory/01-inventory-stock.json)

---

## Headings
- *None (`<h1>`–`<h6>` or `[role="heading"]` not present on initial render).*

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `div[role="columnheader"]` | `ID` | Yes | `page.getByRole('columnheader', { name: 'ID' })` |
| 2 | `div[role="columnheader"]` | `NAME` | Yes | `page.getByRole('columnheader', { name: 'NAME' })` |
| 3 | `div[role="columnheader"]` | `COST CENTER` | Yes | `page.getByRole('columnheader', { name: 'COST CENTER' })` |
| 4 | `div[role="columnheader"]` | `SKU` | Yes | `page.getByRole('columnheader', { name: 'SKU' })` |
| 5 | `div[role="columnheader"]` | `UOM` | Yes | `page.getByRole('columnheader', { name: 'UOM' })` |
| 6 | `div[role="columnheader"]` | `MINIMUM STOCK` | Yes | `page.getByRole('columnheader', { name: 'MINIMUM STOCK' })` |
| 7 | `div[role="columnheader"]` | `QUANTITY` | Yes | `page.getByRole('columnheader', { name: 'QUANTITY' })` |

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
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |
| `button` | `Columns` | Enabled | `page.getByRole('button', { name: 'Columns' })` |
| `button` | `PRINT` | Enabled | `page.getByRole('button', { name: 'PRINT' })` |
| `div[role="combobox"]` | `50` | Enabled | `page.getByRole('combobox', { name: '50' })` |
| `button` | `Go to previous page` | Disabled | `page.getByRole('button', { name: 'Go to previous page' })` |
| `button` | `page 1` | Enabled | `page.getByRole('button', { name: 'page 1' })` |
| `button` | `Go to page 2` | Enabled | `page.getByRole('button', { name: 'Go to page 2' })` |
| `button` | `Go to next page` | Enabled | `page.getByRole('button', { name: 'Go to next page' })` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `input[type="text"]` | `Product Details` | Placeholder: `Product Details`; id=`:rjk:`; Enabled | `page.getByRole('textbox', { name: 'Product Details' })` |
| `input[type="text"]` | `Product SKU` | Placeholder: `Product SKU`; id=`:rjl:`; Enabled | `page.getByRole('textbox', { name: 'Product SKU' })` |
| `div[role="combobox"]` | `All Category` | Enabled | `page.getByRole('combobox', { name: 'All Category' })` |
| `div[role="combobox"]` | `All` | Enabled | `page.getByRole('combobox', { name: 'All' })` |
| `div[role="combobox"]` | `All Cost Center` | Enabled | `page.getByRole('combobox', { name: 'All Cost Center' })` |
| `input[type="checkbox"]` | `Exclude 0 Qty` | Unchecked; Enabled | `page.getByRole('checkbox', { name: 'Exclude 0 Qty' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:rjs:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `ID` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ID' })` |
| `input[type="checkbox"]` | `NAME` | Checked; Enabled | `page.getByRole('checkbox', { name: 'NAME' })` |
| `input[type="checkbox"]` | `COST CENTER` | Checked; Enabled | `page.getByRole('checkbox', { name: 'COST CENTER' })` |
| `input[type="checkbox"]` | `SKU` | Checked; Enabled | `page.getByRole('checkbox', { name: 'SKU' })` |
| `input[type="checkbox"]` | `UOM` | Checked; Enabled | `page.getByRole('checkbox', { name: 'UOM' })` |
| `input[type="checkbox"]` | `MINIMUM STOCK` | Checked; Enabled | `page.getByRole('checkbox', { name: 'MINIMUM STOCK' })` |
| `input[type="checkbox"]` | `QUANTITY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'QUANTITY' })` |
| `input[type="checkbox"]` | `Show/Hide All` | Checked; Enabled | `page.getByRole('checkbox', { name: 'Show/Hide All' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*

---

## Notes
- No data row action button found on list screen.
