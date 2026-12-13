# Open Questions — Bank & Cash Module Extraction (Resolved)

All questions below have been answered and confirmed. These answers are now recorded in [bank-cash-summary.md](file:///c:/Users/varsh/Documents/Playwright%20Gemini/docs/extraction/bank-cash-summary.md), [known_bugs.md](file:///c:/Users/varsh/Documents/Playwright%20Gemini/docs/testcases/known_bugs.md), and [field_improvements.md](file:///c:/Users/varsh/Documents/Playwright%20Gemini/docs/testcases/field_improvements.md).

---

## Global / Cross-Screen Observations
1. **Empty `SAVE` shows no error text or toast:** On all 7 Add screens (`Account Add`, `Expense Add`, `Journal Add`, `Internal Bank Add`, `Debit Note Add`, `Credit Note Add`, `CoA Add`), clicking `SAVE` on an empty form marked required fields as `aria-invalid="true"` but showed **no** inline helper error text and **no** toast alert. Should we treat this as the same known system bug as Purchase / Product & Service?
   - **Answer:** Yes — confirmed known system bug.
2. **Conditional fields when `Payment Mode* = Cheque`:** On `Expense Add`, `Journal Add`, and `Internal Bank Add`, `Payment Mode*` has options `QR Code / UPI`, `Cheque`, and `Cash` (and `Journal List` has a `CHEQUE NO` column). Does selecting `Cheque` (or `QR Code / UPI`) reveal extra fields like `Cheque No`, `Cheque Date`, or `Transaction ID`? If yes, which of those are mandatory?
   - **Answer:** No extra fields.
3. **Unnamed MUI Select dropdowns:** Several MUI Select dropdowns (Currency `INR`, `Paid Through*`, `Payment Mode*`, `Cost Center*`, `Prefix`) do not have an accessible `aria-label` or `<label for>` attribute. The POMs currently locate them via `main div[role="combobox"].nth(...)`. Is that acceptable, or should we also log this as an accessibility/UI defect?
   - **Answer:** Mention they are not accessible (logged as accessibility/UI defect), and continue the tests with the data/locators available.

---

## Account (`account-list`, `account-add`, `account-edit`)
1. **Placeholder typo (`Enter Intetnal Banking Url`):** Both `Account Add` and `Account Edit` spell it `"Intetnal"` instead of `"Internal"`. Should we log this as a minor UI bug?
   - **Answer:** Yes, needs to be added (logged as minor UI bug).
2. **Negative `Initial Balance *`:** `Initial Balance` (`number`) accepted `-5`. Is a negative opening balance allowed (e.g., for bank overdraft / credit accounts), or should it be blocked?
   - **Answer:** Should be marked as a Bug.
3. **`Account Number *` and `Phone` are `number` inputs:** Both silently stripped `-` (`-5` → `5`). Should `Account Number` allow alphanumeric characters / leading zeros, and does `Phone` have a digit-length rule (e.g., 10 digits)?
   - **Answer:** Account Number needs only numeric input.
4. **`Acode` master dropdown:** `Select Acode` loads 100+ numeric codes (`214`, `213`, `212`, ...). Is `Acode` optional on Add, and why is it **disabled** on `Account Edit`?
   - **Answer:** Optional on Add — once Account is created, an `Acode` is automatically assigned if it was not mapped in Add. Therefore it is disabled/locked in Edit.
5. **Extra fields on `Account Edit` (`/edit/19`):** `Account Edit` shows three unlabelled numeric fields that do not appear on `Account Add`: `Parent Account ID` (value `0`, editable), `Parent Acode` (value `0`, editable), and `Account ID` (value `19`, disabled). Should `Parent Account ID` and `Parent Acode` actually be editable by users, or should they be read-only/hidden?
   - **Answer:** Read-only fields (being editable on Edit is a bug/defect).

---

## Account Balance (`account-balance-list`)
1. **Read-only summary screen:** `Account Balance List` has only `ACCOUNT` and `BALANCE` columns, `Search` (by `Account Name`), and `Columns` — with no `+ Add New`, no pagination, and no row actions. When an Expense, Journal, or Internal Bank transfer is created, should we verify that the corresponding account's balance updates automatically on this screen?
   - **Answer:** Yes — need to check if values are added/updated correctly.

---

## Expense (`expense-list`, `expense-add`, `expense-view`)
1. **Negative `Amount *`:** `Enter Amount` (`number`) accepted `-5`. Should negative expense amounts be blocked?
   - **Answer:** Check if it allows saving a negative amount — if it saves, mark as a Bug; if save is blocked, log input acceptance as a defect.
2. **Required dropdowns not marked invalid on empty `SAVE`:** Clicking `SAVE` empty marked only `Enter Description` and `Enter Amount` invalid — `Paid Through*`, `Payment Mode*`, and `Cost Center*` were **not** marked `aria-invalid`. Are those 3 dropdowns still enforced on submit?
   - **Answer:** Yes, they are required and enforced on submit.
3. **`SAVE & ADD NEW` button:** What is the expected behavior of `SAVE & ADD NEW` — does it save the expense, show a success toast, clear the form, and append the new row to the `"Expenses List"` section at the bottom of `Expense Add`?
   - **Answer:** When `SAVE & ADD NEW` is clicked, it clears all fields except Amount Currency. In `Paid Through`, depending on the selected currency, it shows matching bank accounts. The screen does not navigate to the List screen — it stays on the Add screen.
4. **Master dependencies:** `Expense Account` (`Select Ledger Header`, 12 options) and `Category` (`Select Category`, 1 option: `Electricity Bills`) — are either of these mandatory, or optional? And does `Paid Through*` auto-set the currency dropdown next to `Amount *`?
   - **Answer:** The Currency dropdown next to `Amount *` auto-filters `Paid Through*` — select `INR` or `USD` first to choose the matching `Paid Through*` account.

---

## Journal (`journal-list`, `journal-add`, `journal-view`)
1. **Negative `Amount *`:** `Amount` (`number`) accepted `-5`. Should negative amounts be blocked?
   - **Answer:** Yes — mention it as a bug.
2. **Same account in `From *` and `To *`:** Both `From *` and `To *` load from the same 100+ account/ledger list. Should selecting the exact same account in both `From` and `To` be blocked with a validation error?
   - **Answer:** Yes.
3. **Currency selection:** The currency dropdown (`INR`, 118 options) next to `Amount *` is enabled on `Journal Add`. Does selecting a non-INR account or currency trigger an exchange rate field, or is it just stored as-is?
   - **Answer:** Stored as-is.

---

## Internal Bank (`internal-bank-list`, `internal-bank-add`, `internal-bank-view`)
1. **Negative `From Amount *`:** `From Amount` (`number`) accepted `-5`, whereas `Exchange` stripped `-` (`-5` → `5`). Should negative `From Amount` be blocked?
   - **Answer:** Mark it as a system bug.
2. **Currency & `To Amount *` auto-calculation:** Both currency dropdowns (`INR`) and `To Amount *` are disabled on initial load. On `Internal Bank View`, we observed `$ 10.00` × `Exchange 100.00` = `₹ 1000.00`. Please confirm:
   - Do the two currency dropdowns auto-fill from the selected `From Account *` and `To Account *`?
     - **Answer:** Yes.
   - Is `Exchange *` auto-set to `1` when both accounts share the same currency (and editable/required when currencies differ)?
     - **Answer:** It is editable when currencies differ, and **hidden** when both accounts share the same currency.
   - Is `To Amount *` always auto-calculated as `From Amount * Exchange`?
     - **Answer:** In case of different currencies, `To Amount *` is auto-calculated.
3. **Non-bank entries in `From Account *` / `To Account *`:** The account dropdowns included `Net Banking` and `Cheque` alongside bank accounts (`vimal`, `Test Account`, etc.). Is that expected, and should transferring from an account to the same account be blocked?
   - **Answer:** Mark it as a system bug.

---

## Debit Note (`debit-note-list`, `debit-note-add`, `debit-note-view`)
1. **Customer/Vendor selection & `Pending Purchase Invoice` table:** Selecting a record in `Customer Name *` (64 options) presumably populates the `Pending Purchase Invoice` table (`Purchase Invoice Date`, `Code`, `Amount`). Can a Debit Note be saved **without** selecting a pending invoice (standalone), or must the amount be allocated against a pending purchase invoice?
   - **Answer:** Yes, can be saved standalone without linking an invoice. However, the raw toast key `operation-successful` is displayed — mark that toast key as a system bug.
2. **`Customer Name *` not marked invalid on empty `SAVE`:** Only `Enter the Amount` was marked `aria-invalid` on empty `SAVE`. Is `Customer Name *` still enforced?
   - **Answer:** Yes.
3. **No `Delete` row action on `Debit Note List`:** `Debit Note List` only showed `["View"]` in the row action menu (unlike `Credit Note List`, which has `["View", "Delete"]`). Is Delete intentionally disabled for Debit Notes (or only hidden for used/settled rows)?
   - **Answer:** Mark it as a system bug.

---

## Credit Note (`credit-note-list`, `credit-note-add`, `credit-note-view`)
1. **Table column header says `Purchase Invoice Date`:** Under the `Pending Invoice` section on `Credit Note Add`, the first column header reads `"Purchase Invoice Date"` instead of `"Sales Invoice Date"` / `"Invoice Date"`. Should we log this as a UI label bug?
   - **Answer:** Mark as UI Label Bug.
2. **`Pending Invoice` allocation rules:** Same as Debit Note — does selecting a customer load pending sales invoices, and can a Credit Note be created without linking to an invoice?
   - **Answer:** Can be created without linking an invoice. Also, the raw toast key `operation-successful` should be marked as a system bug.
3. **`Customer Name *` not marked invalid on empty `SAVE`:** Only `Enter the Amount` was marked `aria-invalid` on empty `SAVE`.
   - **Answer:** Mark it as a system bug.

---

## Chart of Accounts / CoA (`coa-list`, `coa-add`)
1. **`Parent Ledger *` dependent on `Account Type *`:** `Select Parent Ledger` is disabled on load until an `Account Type *` (24 options, e.g., `Other Expense`, `Cost Of Goods Sold`, `Income`, etc.) is chosen. Does choosing `Account Type *` dynamically filter `Parent Ledger *` options?
   - **Answer:** Yes.
2. **Is `Code` optional or auto-generated?** `Code` (`Enter Code`) has no `*` asterisk and was not marked invalid on empty `SAVE`. Does it auto-generate if left blank, and must it be unique?
   - **Answer:** It is optional and auto-generates if not filled on the Add screen.
3. **`CoA List` has `View` and `Edit` row actions:** We extracted `CoA List` and `CoA Add` (the two URLs provided), and noticed `CoA List` row actions include `View` and `Edit` (no `Delete`). Do you want us to extract `CoA View` and `CoA Edit` later, or are `List` + `Add` sufficient for now?
   - **Answer:** List and Add are enough.
