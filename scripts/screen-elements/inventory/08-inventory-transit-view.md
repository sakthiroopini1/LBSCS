# 08 — Inventory Transit View

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/1/view/19`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/1/view/19`)
- **Page Title:** `Inventory Transit | LBSCS`
- **JSON:** [08-inventory-transit-view.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/inventory/08-inventory-transit-view.json)

---

## Headings
| # | Tag / Role | Level | Text | Suggested Locator |
|---|---|---|---|---|
| 1 | `h6` | 6 | `Inventory Transit View` | `page.getByRole('heading', { name: 'Inventory Transit View' })` |
| 2 | `h6` | 6 | `Date` | `page.getByRole('heading', { name: 'Date' })` |
| 3 | `h6` | 6 | `From Cost Center` | `page.getByRole('heading', { name: 'From Cost Center' })` |
| 4 | `h6` | 6 | `Type` | `page.getByRole('heading', { name: 'Type' })` |
| 5 | `h6` | 6 | `Comments` | `page.getByRole('heading', { name: 'Comments' })` |

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `th[role="columnheader"]` | `S.No` | No | `page.getByRole('columnheader', { name: 'S.No' })` |
| 2 | `th[role="columnheader"]` | `Name` | No | `page.getByRole('columnheader', { name: 'Name' })` |
| 3 | `th[role="columnheader"]` | `Qty` | No | `page.getByRole('columnheader', { name: 'Qty' })` |
| 4 | `th[role="columnheader"]` | `UOM` | No | `page.getByRole('columnheader', { name: 'UOM' })` |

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

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*
