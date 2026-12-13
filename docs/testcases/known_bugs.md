# Known System Bugs (Observed During Extraction & Confirmed)

> **Note:** These are confirmed system bugs in LBSCS React Beta 2.0. Automated tests annotate or account for them as expected known bugs and should **not** be rerun to "fix" them.

1. **Cross-Screen — Silent Empty-Form `SAVE` Validation**:
   - On all 9 Add screens (`Products`, `Services`, `UOM`, `Bundle Configuration`, `HSN Code`, `Tax Group`, `Tax`, `Category`, `Delivery Challan`), clicking `SAVE` with an empty form marks required inputs `aria-invalid="true"`, but **displays zero inline error messages and zero toast alerts**.
2. **Products Add — Enabled `"Select"` Option in `Tax Preference*`**:
   - `Tax Preference*` contains both `"Select Tax Preference"` (disabled) and an enabled `"Select"` option alongside `Non Taxable`, `Taxable`, `Out of Scope`, and `Non-GST Supply`.
3. **Products Add — `Opening Stock` & `Min Stock` Missing `required` Attribute**:
   - When `Track Stock` is checked, `Opening Stock` and `Min Stock` appear as `spinbutton` inputs with `required=false` in the DOM despite being mandatory fields.
4. **Delivery Challan Add — `Qty` Accepts Negative Numbers**:
   - The numeric `Qty` field accepts `"-5"` without rejecting or clearing it on input.
5. **Delivery Challan Add — Missing Validation on `From Cost Center*` and `To Cost Center*`**:
   - Clicking `SAVE` empty marks `Product list...`, `Qty`, and `Uom Details...` as `aria-invalid="true"`, but does **not** validate `From Cost Center*` or `To Cost Center*`.
6. **Products Edit — Missing Accessible Names on Comboboxes**:
   - 4 pre-populated MUI Select comboboxes have empty accessible names (`""`), making role-based targeting ambiguous.
7. **HSN Code Add — `Enter HSN Code` Accepts Non-Numeric Input (`HSN_ADD_003`)**:
   - Typing `"ABC!@#"` into `Enter HSN Code` was accepted (`value="ABC!@#"`), violating the numeric-only rule.
8. **Bundle Configuration Add — `Qty` Accepts Non-Numeric Input (`BND_ADD_003`)**:
   - Typing `"abc!@#"` into `Qty` was accepted (`value="abc!@#"`).

---

## Bank & Cash Module

9. **Bank & Cash Cross-Screen — Silent Empty-Form `SAVE` Validation**:
   - On all 7 Add screens (`Account Add`, `Expense Add`, `Journal Add`, `Internal Bank Add`, `Debit Note Add`, `Credit Note Add`, `CoA Add`), clicking `SAVE` on an empty form marks required inputs `aria-invalid="true"`, but displays **zero inline helper error messages and zero toast alerts**.
10. **Bank & Cash Cross-Screen — Missing Accessible Names on MUI Select Comboboxes (Accessibility Defect)**:
    - Several MUI Select dropdowns (`Currency INR`, `Paid Through*`, `Payment Mode*`, `Cost Center*`, `Prefix`, and `Customer Name *` on Debit/Credit Note) lack `aria-label` or `<label for>` attributes, forcing positional locators (`main div[role="combobox"].nth(...)`).
11. **Account Add & Edit — Placeholder Typo (`Enter Intetnal Banking Url`) (Minor UI Bug)**:
    - Both `Account Add` and `Account Edit` spell `"Internal"` as `"Intetnal"` in the `Internal Banking URL` placeholder.
12. **Account Add — `Initial Balance *` Accepts Negative Numbers & Zero (`0`)**:
    - The numeric `Initial Balance *` field accepts `"-5"` and also allows saving `"0"` (rule: Initial Balance should not be negative or `0`).
13. **Account Edit — `Parent Account ID` and `Parent Acode` Are Editable Instead of Read-Only**:
    - On `Account Edit`, `Parent Account ID` and `Parent Acode` render as editable unlabelled numeric inputs (`0`) instead of read-only fields.
14. **Expense Add — `Enter Amount` Accepts Negative Numbers (Bug if Save Allowed / Defect if Blocked)**:
    - `Enter Amount` accepts `"-5"` on input; tests must verify whether saving is allowed (Bug) or rejected (input defect).
15. **Journal Add — `Amount *` Accepts Negative Numbers**:
    - The numeric `Amount *` field accepts `"-5"` instead of blocking negative values.
16. **Internal Bank Add — `From Amount *` Accepts Negative Numbers**:
    - The numeric `From Amount *` field accepts `"-5"` instead of blocking negative values.
17. **Internal Bank Add — Non-Bank Entries in `From Account *` / `To Account *` Dropdowns**:
    - Non-bank payment methods (`Net Banking`, `Cheque`) appear alongside bank accounts in the `From Account *` and `To Account *` dropdowns.
18. **Debit Note Add & Credit Note Add — Raw Toast Key `operation-successful`**:
    - Saving a standalone Debit Note or Credit Note displays the raw translation/message key `"operation-successful"` in the toast instead of a formatted user-facing message.
19. **Debit Note List — Missing `Delete` Row Action**:
    - `Debit Note List` row action menu only exposes `View` and is missing `Delete` (unlike `Credit Note List`, which exposes `View` and `Delete`).
20. **Debit Note Add & Credit Note Add — `Customer Name *` Not Marked Invalid on Empty `SAVE`**:
    - Clicking `SAVE` on an empty form marks only `Enter the Amount` as `aria-invalid="true"` and does not mark `Customer Name *` invalid.
21. **Credit Note Add — Wrong Column Header `Purchase Invoice Date` (UI Label Bug)**:
    - Under the `Pending Invoice` table on `Credit Note Add`, the first column header reads `"Purchase Invoice Date"` instead of `"Sales Invoice Date"` / `"Invoice Date"`.
22. **Expense Add — `Paid Through*` Resets to `"Choose An Account"` Without Currency Change**:
    - Selecting a valid `Paid Through*` account and filling the remaining fields without changing Currency (`INR`) causes `Paid Through*` to reset back to `"Choose An Account"` (marked `invalid`), blocking `SAVE` and `SAVE & ADD NEW` (confirmed via failure video on `EXP_ADD_005` & `EXP_ADD_006`).
