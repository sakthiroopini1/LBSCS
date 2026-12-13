# Input Field Type vs. Label Mismatch Report (Purchase, Inventory, Sales)

Generated from automated Playwright validation (`tests/input-field-validation.spec.js`) against Beta 2.0 (`https://lbscsv2react.accozen.co.in/v2/#/`), following static analysis of 41 screens (197 text-entry controls) in `screen-elements/`.

## 1. Confirmed High & Medium Mismatches

| Code | Severity | Module | Screen | Field | Built As | Expected Type | Bad Input(s) Accepted | Save Behavior & Error Shown | Confirmed? |
|---|---|---|---|---|---|---|---|---|---|
| `A2` | **HIGH** | Inventory | Inventory Transit Add | `Qty` | `input[type="text"]` | Positive integer | `abc`, `!@#$%`, `12.5`, `-5`, `1e3` | Stayed on page; retained `"abc"`; **no toast or inline error** | **Yes** |
| `A3-PO-QTY` | **HIGH** | Purchase | Purchase Order Add | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | Stayed on page; retained `"12.5"`; **no toast or inline error** | **Yes** |
| `A3-PO-DISCOUNT` | **HIGH** | Purchase | Purchase Order Add | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` (multiple decimals) | Stayed on page; retained `"12.3.4"`; **no toast or inline error** | **Yes** |
| `A3-SE-QTY` | **HIGH** | Sales | Sales Estimate Add | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | Stayed on page; retained `"12.5"`; **no toast or inline error** | **Yes** |
| `A3-SE-DISCOUNT` | **HIGH** | Sales | Sales Estimate Add | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` | Stayed on page; retained `"12.3.4"`; **no toast or inline error** | **Yes** |
| `A3-SO-QTY` | **HIGH** | Sales | Sales Order Add | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | Stayed on page; retained `"12.5"`; **no toast or inline error** | **Yes** |
| `A3-SO-DISCOUNT` | **HIGH** | Sales | Sales Order Add | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` | Stayed on page; retained `"12.3.4"`; **no toast or inline error** | **Yes** |
| `A3-SOE-QTY` | **HIGH** | Sales | Sales Order Edit | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | *(Not saved to avoid mutating existing record)* | **Yes** |
| `A3-SOE-DISCOUNT` | **HIGH** | Sales | Sales Order Edit | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` | *(Not saved to avoid mutating existing record)* | **Yes** |
| `A3-SI-QTY` | **HIGH** | Sales | Sales Invoice Add | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | Stayed on page; retained `"12.5"`; **no toast or inline error** | **Yes** |
| `A3-SI-DISCOUNT` | **HIGH** | Sales | Sales Invoice Add | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` | Stayed on page; retained `"12.3.4"`; **no toast or inline error** | **Yes** |
| `A3-SIE-QTY` | **HIGH** | Sales | Sales Invoice Edit | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | *(Not saved to avoid mutating existing record)* | **Yes** |
| `A3-SIE-DISCOUNT` | **HIGH** | Sales | Sales Invoice Edit | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` | *(Not saved to avoid mutating existing record)* | **Yes** |
| `A3-SID-QTY` | **HIGH** | Sales | Sales Invoice Duplicate | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | *(Not saved)* | **Yes** |
| `A3-SID-DISCOUNT` | **HIGH** | Sales | Sales Invoice Duplicate | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` | *(Not saved)* | **Yes** |
| `A3-CSIR-QTY` | **HIGH** | Sales | Customer Sales Invoice Return Add | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | Stayed on page; retained `"12.5"`; **no toast or inline error** | **Yes** |
| `A3-CSIR-DISCOUNT` | **HIGH** | Sales | Customer Sales Invoice Return Add | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` | Stayed on page; retained `"12.3.4"`; **no toast or inline error** | **Yes** |
| `A3-CSIRE-QTY` | **HIGH** | Sales | Customer Sales Invoice Return Edit | Item Row 1 `QTY` | `input[type="text"]` | Integer | `12.5` | *(Not saved to avoid mutating existing record)* | **Yes** |
| `A3-CSIRE-DISCOUNT` | **HIGH** | Sales | Customer Sales Invoice Return Edit | Item Row 1 `DISCOUNT` | `input[type="text"]` | Decimal | `12.3.4` | *(Not saved to avoid mutating existing record)* | **Yes** |
| `B1` | **MEDIUM** | Sales | Customer Add | `Email` | `input[type="text"]` | `type="email"` | `not-an-email`, `a b@c.com` | Stayed on page; toast: `"Please fill all required fields"`; no inline email error; retained `"not-an-email"` | **Yes** |
| `B1-EDIT` | **MEDIUM** | Sales | Customer Edit | `Email` | `input[type="text"]` | `type="email"` | `not-an-email`, `a b@c.com` | *(Not saved to avoid mutating existing record)* | **Yes** |
| `B3-SID-GST` | **MEDIUM** | Sales | Sales Invoice Duplicate | `Tax No` | `input[type="text"]` | 15-char alphanumeric GSTIN | `33ABCDE1234F1Z!`, `short` | *(Not saved)* | **Yes** |

### Suspects That Passed Runtime Validation (Ruled Out)
- **Item Row 1 `PRICE`** (`input[type="text"]` across all 9 item-table screens): JS mask successfully blocked `abc`, `!@#$%`, `-10`, `1e3`, and `12.3.4`.
- **Customer Add & Edit — `Enter Fssai No`** (`B2`) and **`Enter the Mobile No`** (`B4`): Rejected letters and special characters in runtime probes.
- **Sales Payment Add & Sales Payment Return Add — `Amount`** (`C1`): `input[type="number"]` rejected `-10`, `abc`, `!@#$%`, `1e3`, and `12.3.4`.
- **Conditional Fields Not Rendered on Initial Load**: `Enter Opening Balance` on Customer Add (`A1`) and `Enter GST No` on Customer Edit (`B3`).

---

## 2. Low Severity Notes (Category C — `type="number"` Edge Cases)

| Code | Module | Screen | Field | Built As | Edge Case Accepted | Save Behavior & Error Shown |
|---|---|---|---|---|---|---|
| `C2-SA-QTY` | Inventory | Stock Adjustment Add | `Qty` | `input[type="number"]` | `12.5` (decimal for integer qty) | Stayed on page; retained `"12.5"`; no toast/inline error |
| `C2-SW-QTY` | Inventory | Stock Wastage Add | `Qty` | `input[type="number"]` | `12.5` (decimal for integer qty) | Stayed on page; retained `"12.5"`; no toast/inline error |
| `C4-SE-INS` | Sales | Sales Estimate Add | `Insurance %` | `input[type="number"]` | `150` (> 100%) | Stayed on page; retained `"150"`; no toast/inline error |
| `C4-SE-PACK` | Sales | Sales Estimate Add | `Packing %` | `input[type="number"]` | `150` (> 100%) | Stayed on page; retained `"150"`; no toast/inline error |
| `C4-SO-INS` | Sales | Sales Order Add | `Insurance %` | `input[type="number"]` | `150` (> 100%) | Stayed on page; retained `"150"`; no toast/inline error |
| `C4-SO-PACK` | Sales | Sales Order Add | `Packing %` | `input[type="number"]` | `150` (> 100%) | Stayed on page; retained `"150"`; no toast/inline error |
| `C4-SI-INS` | Sales | Sales Invoice Add | `Insurance %` | `input[type="number"]` | `150` (> 100%) | Stayed on page; retained `"150"`; no toast/inline error |
| `C3-SO-NO` | Sales | Sales Order Edit | `Order No` | `input[type="number"]` | `12.5` (decimal doc no) | *(Not saved)* |
| `C3-SI-NO` | Sales | Sales Invoice Edit | `Invoice No` | `input[type="number"]` | `12.5` (decimal doc no) | *(Not saved)* |
| `C3-SID-NO` | Sales | Sales Invoice Duplicate | `Invoice No` | `input[type="number"]` | `12.5` (decimal doc no) | *(Not saved)* |
| `C3-CSIR-NO` | Sales | Customer Sales Invoice Return Edit | `Invoice No` | `input[type="number"]` | `12.5` (decimal doc no) | *(Not saved)* |

---

## 3. Related UI / Accessibility Observations (Category D)

- **D1 (`Sales Invoice Add/Edit/Duplicate`)**: The Packing % spinbutton uses `"0"` (its placeholder) as its accessible name instead of a descriptive label.
- **D2 (All item-table screens across Purchase & Sales)**: `PRICE`, `QTY`, and `DISCOUNT` inputs have no accessible name (`id=":rXX:"` only).
- **D3 (`Customer Sales Invoice Return View`)**: Static JSON listed enabled controls, but live runtime inspection confirmed **0 enabled inputs/textareas** on the View screen.
- **D4 (`Customer Add` vs `Customer Edit`)**: `Customer Add` does not show `Enter Opening Balance` or `Enter GST No` on initial load.
