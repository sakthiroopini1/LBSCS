# 03 — Purchase Order View

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/4`
- **Page Title:** `Purchase | LBSCS`
- **JSON:** [03-purchase-order-view.json](file:///c:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/03-purchase-order-view.json)

---

## Headings
| # | Tag | Level | Text | Suggested Locator |
|---|---|---|---|---|
| 1 | `h6` | 6 | `Purchase Order View` | `page.getByRole('heading', { name: 'Purchase Order View' })` |

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `th[role="columnheader"]` | `#` | No | `page.getByRole('columnheader', { name: '#' })` |
| 2 | `th[role="columnheader"]` | `Name` | No | `page.getByRole('columnheader', { name: 'Name' })` |
| 3 | `th[role="columnheader"]` | `UOM` | No | `page.getByRole('columnheader', { name: 'UOM' })` |
| 4 | `th[role="columnheader"]` | `Qty` | No | `page.getByRole('columnheader', { name: 'Qty' })` |
| 5 | `th[role="columnheader"]` | `Price` | No | `page.getByRole('columnheader', { name: 'Price' })` |
| 6 | `th[role="columnheader"]` | `Row Total` | No | `page.getByRole('columnheader', { name: 'Row Total' })` |

---

## Interactive Controls

### Global Header
| Tag / Role | Name | State | Suggested Locator |
|---|---|---|---|
| `button` | `open drawer` | Enabled | `page.getByRole('button', { name: 'open drawer' })` |
| `button` | `open more menu` | Enabled | `page.getByRole('button', { name: 'open more menu' })` |

### Main Content
| Tag / Role | Name | State | Suggested Locator |
|---|---|---|---|
| `button` | `BACK` | Enabled | `page.getByRole('button', { name: 'BACK' })` |
| `button` | `Edit` | Enabled | `page.getByRole('button', { name: 'Edit' })` |
| `button` | `Print` | Enabled | `page.getByRole('button', { name: 'Print' })` |

---

## Toasts / Alerts
- *None observed.*
