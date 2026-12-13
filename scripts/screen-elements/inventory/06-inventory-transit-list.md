# 06 — Inventory Transit List

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/list/page/1`)
- **Page Title:** `Inventory Transit | LBSCS`
- **Breadcrumb Text:** `Inventory Transit Result Based On To Date: 2026/12/08`
- **JSON:** [06-inventory-transit-list.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/inventory/06-inventory-transit-list.json)

---

## Headings
- *None (`<h1>`–`<h6>` or `[role="heading"]` not present on initial render).*

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `div[role="columnheader"]` | `ID` | Yes | `page.getByRole('columnheader', { name: 'ID' })` |
| 2 | `div[role="columnheader"]` | `DATE` | Yes | `page.getByRole('columnheader', { name: 'DATE' })` |
| 3 | `div[role="columnheader"]` | `FROM COST CENTER` | Yes | `page.getByRole('columnheader', { name: 'FROM COST CENTER' })` |
| 4 | `div[role="columnheader"]` | `TYPE` | Yes | `page.getByRole('columnheader', { name: 'TYPE' })` |
| 5 | `div[role="columnheader"]` | `STATUS` | Yes | `page.getByRole('columnheader', { name: 'STATUS' })` |
| 6 | `div[role="columnheader"]` | `ACTION` | Yes | `page.getByRole('columnheader', { name: 'ACTION' })` |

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
| `button` | *(unnamed)* | Row action menu trigger (1 per table row; 19 visible buttons); Enabled | `page.getByRole('row').getByRole('button')` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `span[role="spinbutton"]` | `Year` | Group: `From Date`; id=`:rrg:-year`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `From Date`; id=`:rrg:-month`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `From Date`; id=`:rrg:-day`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `From Date`; Enabled | `page.getByRole('group', { name: 'From Date' }).getByRole('button', { name: 'Choose date' })` |
| `span[role="spinbutton"]` | `Year` | id=`:rrl:-year`; Enabled | `page.getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | id=`:rrl:-month`; Enabled | `page.getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | id=`:rrl:-day`; Enabled | `page.getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date, selected date is Dec 8, 2026` | Enabled | `page.getByRole('button', { name: 'Choose date, selected date is Dec 8, 2026' })` |
| `div[role="combobox"]` | `From Cost Center` | Enabled | `page.getByRole('combobox', { name: 'From Cost Center' })` |
| `div[role="combobox"]` | `Type` | Enabled | `page.getByRole('combobox', { name: 'Type' })` |
| `div[role="combobox"]` | `All Status` | Enabled | `page.getByRole('combobox', { name: 'All Status' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:rrv:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `ID` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ID' })` |
| `input[type="checkbox"]` | `DATE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'DATE' })` |
| `input[type="checkbox"]` | `FROM COST CENTER` | Checked; Enabled | `page.getByRole('checkbox', { name: 'FROM COST CENTER' })` |
| `input[type="checkbox"]` | `TYPE` | Checked; Enabled | `page.getByRole('checkbox', { name: 'TYPE' })` |
| `input[type="checkbox"]` | `STATUS` | Checked; Enabled | `page.getByRole('checkbox', { name: 'STATUS' })` |
| `input[type="checkbox"]` | `ACTION` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ACTION' })` |
| `input[type="checkbox"]` | `Show/Hide All` | Checked; Enabled | `page.getByRole('checkbox', { name: 'Show/Hide All' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |

### 3. Row Action Menu (Row action button in ACTION column)
- `menuitem` `"View"` — `page.getByRole('menuitem', { name: 'View' })`

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*

---

## Notes
- Row action menu opened; no Delete option present.
