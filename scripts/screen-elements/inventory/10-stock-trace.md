# 10 — Stock Trace

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/stocktrace/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/stocktrace/list/page/1`)
- **Page Title:** `Stock Trace | LBSCS`
- **Breadcrumb Text:** `Stock Trace Result Based On To Date: 2026/12/08`
- **JSON:** [10-stock-trace.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/inventory/10-stock-trace.json)

---

## Headings
- *None (`<h1>`–`<h6>` or `[role="heading"]` not present on initial render).*

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `div[role="columnheader"]` | `ID` | Yes | `page.getByRole('columnheader', { name: 'ID' })` |
| 2 | `div[role="columnheader"]` | `PRODUCT NAME` | Yes | `page.getByRole('columnheader', { name: 'PRODUCT NAME' })` |
| 3 | `div[role="columnheader"]` | `UPDATED BY` | Yes | `page.getByRole('columnheader', { name: 'UPDATED BY' })` |
| 4 | `div[role="columnheader"]` | `COST CENTER` | Yes | `page.getByRole('columnheader', { name: 'COST CENTER' })` |
| 5 | `div[role="columnheader"]` | `SKU` | Yes | `page.getByRole('columnheader', { name: 'SKU' })` |
| 6 | `div[role="columnheader"]` | `UOM NAME` | Yes | `page.getByRole('columnheader', { name: 'UOM NAME' })` |
| 7 | `div[role="columnheader"]` | `DESCRIPTION` | Yes | `page.getByRole('columnheader', { name: 'DESCRIPTION' })` |
| 8 | `div[role="columnheader"]` | `QUANTITY(+)` | Yes | `page.getByRole('columnheader', { name: 'QUANTITY(+)' })` |
| 9 | `div[role="columnheader"]` | `QUANTITY(-)` | Yes | `page.getByRole('columnheader', { name: 'QUANTITY(-)' })` |
| 10 | `div[role="columnheader"]` | `CURRENT STOCK` | Yes | `page.getByRole('columnheader', { name: 'CURRENT STOCK' })` |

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
| `button` | `Go to page 3` | Enabled | `page.getByRole('button', { name: 'Go to page 3' })` |
| `button` | `Go to page 4` | Enabled | `page.getByRole('button', { name: 'Go to page 4' })` |
| `button` | `Go to page 5` | Enabled | `page.getByRole('button', { name: 'Go to page 5' })` |
| `button` | `Go to page 10` | Enabled | `page.getByRole('button', { name: 'Go to page 10' })` |
| `button` | `Go to next page` | Enabled | `page.getByRole('button', { name: 'Go to next page' })` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `span[role="spinbutton"]` | `Year` | Group: `From Date`; id=`:r102:-year`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `From Date`; id=`:r102:-month`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `From Date`; id=`:r102:-day`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `From Date`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('button', { name: 'Choose date' })` |
| `span[role="spinbutton"]` | `Year` | id=`:r107:-year`; Enabled | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | id=`:r107:-month`; Enabled | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | id=`:r107:-day`; Enabled | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date, selected date is Dec 8, 2026` | Enabled | `page.getByRole('button', { name: 'Choose date, selected date is Dec 8, 2026' })` |
| `input[type="text"]` | `Product Details` | Placeholder: `Product Details`; id=`filter-product_id`; Enabled | `page.getByRole('combobox', { name: 'Product Details' })` |
| `div[role="combobox"]` | `All Cost Center` | Enabled | `page.getByRole('combobox', { name: 'All Cost Center' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:r10h:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `ID` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ID' })` |
| `input[type="checkbox"]` | `PRODUCT NAME` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PRODUCT NAME' })` |
| `input[type="checkbox"]` | `UPDATED BY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'UPDATED BY' })` |
| `input[type="checkbox"]` | `COST CENTER` | Checked; Enabled | `page.getByRole('checkbox', { name: 'COST CENTER' })` |
| `input[type="checkbox"]` | `SKU` | Checked; Enabled | `page.getByRole('checkbox', { name: 'SKU' })` |
| `input[type="checkbox"]` | `UOM NAME` | Checked; Enabled | `page.getByRole('checkbox', { name: 'UOM NAME' })` |
| `input[type="checkbox"]` | `DESCRIPTION` | Checked; Enabled | `page.getByRole('checkbox', { name: 'DESCRIPTION' })` |
| `input[type="checkbox"]` | `QUANTITY(+)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'QUANTITY(+)' })` |
| `input[type="checkbox"]` | `QUANTITY(-)` | Checked; Enabled | `page.getByRole('checkbox', { name: 'QUANTITY(-)' })` |
| `input[type="checkbox"]` | `CURRENT STOCK` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CURRENT STOCK' })` |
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
