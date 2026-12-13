# 02 — Stock Adjustment List

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/stockadjustment/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/stockadjustment/list/page/1`)
- **Page Title:** `Stock Adjustment | LBSCS`
- **Breadcrumb Text:** `Stock Adjustment`
- **JSON:** [02-stock-adjustment-list.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/inventory/02-stock-adjustment-list.json)

---

## Headings
- *None (`<h1>`–`<h6>` or `[role="heading"]` not present on initial render).*

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `div[role="columnheader"]` | `ID` | Yes | `page.getByRole('columnheader', { name: 'ID' })` |
| 2 | `div[role="columnheader"]` | `COST CENTER` | Yes | `page.getByRole('columnheader', { name: 'COST CENTER' })` |
| 3 | `div[role="columnheader"]` | `PRODUCT NAME` | Yes | `page.getByRole('columnheader', { name: 'PRODUCT NAME' })` |
| 4 | `div[role="columnheader"]` | `DATE` | Yes | `page.getByRole('columnheader', { name: 'DATE' })` |
| 5 | `div[role="columnheader"]` | `SKU` | Yes | `page.getByRole('columnheader', { name: 'SKU' })` |
| 6 | `div[role="columnheader"]` | `UOM` | Yes | `page.getByRole('columnheader', { name: 'UOM' })` |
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
| `button` | `+ Add New` | Enabled | `page.getByRole('button', { name: '+ Add New' })` |
| `button` | `Columns` | Enabled | `page.getByRole('button', { name: 'Columns' })` |
| `div[role="combobox"]` | `50` | Enabled | `page.getByRole('combobox', { name: '50' })` |
| `button` | `Go to previous page` | Disabled | `page.getByRole('button', { name: 'Go to previous page' })` |
| `button` | `page 1` | Enabled | `page.getByRole('button', { name: 'page 1' })` |
| `button` | `Go to next page` | Disabled | `page.getByRole('button', { name: 'Go to next page' })` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `input[type="text"]` | `Product Name` | Placeholder: `Product Name`; id=`filter-product_id`; Enabled | `page.getByRole('combobox', { name: 'Product Name' })` |
| `div[role="combobox"]` | `All Cost Center` | Enabled | `page.getByRole('combobox', { name: 'All Cost Center' })` |
| `span[role="spinbutton"]` | `Year` | Group: `From Date`; id=`:rlb:-year`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `From Date`; id=`:rlb:-month`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `From Date`; id=`:rlb:-day`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `From Date`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('button', { name: 'Choose date' })` |
| `span[role="spinbutton"]` | `Year` | Group: `To Date`; id=`:rlg:-year`; Enabled | `page.getByRole('group', { name: 'To Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `To Date`; id=`:rlg:-month`; Enabled | `page.getByRole('group', { name: 'To Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `To Date`; id=`:rlg:-day`; Enabled | `page.getByRole('group', { name: 'To Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `To Date`; Enabled | `page.getByRole('group', { name: 'To Date' }).getByRole('button', { name: 'Choose date' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:rln:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `ID` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ID' })` |
| `input[type="checkbox"]` | `COST CENTER` | Checked; Enabled | `page.getByRole('checkbox', { name: 'COST CENTER' })` |
| `input[type="checkbox"]` | `PRODUCT NAME` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PRODUCT NAME' })` |
| `input[type="checkbox"]` | `DATE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'DATE' })` |
| `input[type="checkbox"]` | `SKU` | Checked; Enabled | `page.getByRole('checkbox', { name: 'SKU' })` |
| `input[type="checkbox"]` | `UOM` | Checked; Enabled | `page.getByRole('checkbox', { name: 'UOM' })` |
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
