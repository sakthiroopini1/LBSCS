# 01 — Purchase Order List

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/purchaseestimate/list/page/1`
- **Page Title:** `Purchase Order | LBSCS`
- **Breadcrumb Text:** `Purchase Order` *(rendered as `<p>`, not `<h1>`–`<h6>`)*
- **JSON:** [01-purchase-order-list.json](file:///c:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/01-purchase-order-list.json)

---

## Headings
- *None (`<h1>`–`<h6>` or `[role="heading"]` not present on initial render or expanded panels).*

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `div[role="columnheader"]` | `ID` | Yes | `page.getByRole('columnheader', { name: 'ID' })` |
| 2 | `div[role="columnheader"]` | `COMPANY NAME` | Yes | `page.getByRole('columnheader', { name: 'COMPANY NAME' })` |
| 3 | `div[role="columnheader"]` | `VENDOR NAME` | Yes | `page.getByRole('columnheader', { name: 'VENDOR NAME' })` |
| 4 | `div[role="columnheader"]` | `ADVANCE AMOUNT (INR)` | Yes | `page.getByRole('columnheader', { name: 'ADVANCE AMOUNT (INR)' })` |
| 5 | `div[role="columnheader"]` | `TOTAL AMOUNT (INR)` | Yes | `page.getByRole('columnheader', { name: 'TOTAL AMOUNT (INR)' })` |
| 6 | `div[role="columnheader"]` | `ADVANCE AMOUNT (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'ADVANCE AMOUNT (Customer Currency)' })` |
| 7 | `div[role="columnheader"]` | `TOTAL AMOUNT (Customer Currency)` | Yes | `page.getByRole('columnheader', { name: 'TOTAL AMOUNT (Customer Currency)' })` |
| 8 | `div[role="columnheader"]` | `ORDER DATE` | Yes | `page.getByRole('columnheader', { name: 'ORDER DATE' })` |
| 9 | `div[role="columnheader"]` | `VALID DATE` | Yes | `page.getByRole('columnheader', { name: 'VALID DATE' })` |
| 10 | `div[role="columnheader"]` | `STATUS` | Yes | `page.getByRole('columnheader', { name: 'STATUS' })` |
| 11 | `div[role="columnheader"]` | `ACTION` | Yes | `page.getByRole('columnheader', { name: 'ACTION' })` |

---

## Interactive Controls (Initial Screen)

### Global Header
| Tag / Role | Name | State | Suggested Locator |
|---|---|---|---|
| `button` | `open drawer` | Enabled | `page.getByRole('button', { name: 'open drawer' })` |
| `button` | `open more menu` | Enabled | `page.getByRole('button', { name: 'open more menu' })` |

### Main Content
| Tag / Role | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | `Search` | Toolbar filter toggle | `page.getByRole('button', { name: 'Search' })` |
| `button` | `+ Add New` | Toolbar create button | `page.getByRole('button', { name: '+ Add New' })` |
| `button` | `Columns` | Toolbar column customizer toggle | `page.getByRole('button', { name: 'Columns' })` |
| `button` | *(unnamed)* | Row action menu trigger (1 per row; 4 visible rows) | `page.getByRole('row').getByRole('button')` |
| `div[role="combobox"]` | `50` | Row per page selector | `page.getByRole('combobox', { name: '50' })` |
| `button` | `Go to previous page` | Disabled | `page.getByRole('button', { name: 'Go to previous page' })` |
| `button` | `page 1` | Enabled | `page.getByRole('button', { name: 'page 1' })` |
| `button` | `Go to next page` | Disabled | `page.getByRole('button', { name: 'Go to next page' })` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Placeholder / Group | Suggested Locator |
|---|---|---|---|
| `input[type="text"]` | `Order ID` | Placeholder: `Order ID` | `page.getByRole('textbox', { name: 'Order ID' })` |
| `input[role="combobox"]` | `Vendor Name` | Placeholder: `Vendor Name`, `id="filter-customer_id"` | `page.getByRole('combobox', { name: 'Vendor Name' })` |
| `span[role="spinbutton"]` | `Year` | Group: `Order Date` | `page.getByRole('group', { name: 'Order Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `Order Date` | `page.getByRole('group', { name: 'Order Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `Order Date` | `page.getByRole('group', { name: 'Order Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `Order Date` | `page.getByRole('group', { name: 'Order Date' }).getByRole('button', { name: 'Choose date' })` |
| `span[role="spinbutton"]` | `Year` | Group: `Valid Date` | `page.getByRole('group', { name: 'Valid Date' }).getByRole('spinbutton', { name: 'Year' })` |
| `span[role="spinbutton"]` | `Month` | Group: `Valid Date` | `page.getByRole('group', { name: 'Valid Date' }).getByRole('spinbutton', { name: 'Month' })` |
| `span[role="spinbutton"]` | `Day` | Group: `Valid Date` | `page.getByRole('group', { name: 'Valid Date' }).getByRole('spinbutton', { name: 'Day' })` |
| `button` | `Choose date` | Group: `Valid Date` | `page.getByRole('group', { name: 'Valid Date' }).getByRole('button', { name: 'Choose date' })` |
| `div[role="combobox"]` | `Select Status` | Status dropdown | `page.getByRole('combobox', { name: 'Select Status' })` |
| `button` | `Reset` | Panel reset | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Panel submit | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
- **Controls:**
  - Close icon `button` (unnamed)
  - `searchbox` `"Search"` (`placeholder="Search"`)
  - 11 checked column `checkbox` controls: `ID`, `COMPANY NAME`, `VENDOR NAME`, `ADVANCE AMOUNT (INR)`, `TOTAL AMOUNT (INR)`, `ADVANCE AMOUNT (Customer Currency)`, `TOTAL AMOUNT (Customer Currency)`, `ORDER DATE`, `VALID DATE`, `STATUS`, `ACTION`
  - `checkbox` `"Show/Hide All"` (checked)
  - `button` `"Reset"`

### 3. Row Action Menu (ACTION column button)
- `menuitem` `"View"`
- `menuitem` `"Edit"`
- `menuitem` `"Delete"`

---

## Confirmation Dialogs (Inspected Only, Dismissed via `No`)
- **Delete Confirmation (`[role="dialog"]`)**
  - **Visible Text:** `Delete Confirmation` / `Are you sure you want to delete this Purchase Estimate ?`
  - **Controls:**
    - `button` `"Yes"` *(destructive confirm — NOT clicked)*
    - `button` `"No"` *(safe dismiss — clicked)*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dialog dismissal.*
