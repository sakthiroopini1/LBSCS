# Open Questions — Purchase Module Extraction

Below are the questions and observations grouped by screen from Phase 2 extraction. Please review and confirm how you want tests/POMs to handle each item.

---

## Global / Cross-Screen Observations
1. **Empty `SAVE` validation feedback:** On all 5 Add screens (`Purchase Invoice Add`, `Purchase Payment Add`, `Purchase Payment Return Add`, `Goods Received Note Add`, `Purchase Order Add`), clicking `SAVE` on an empty form did not navigate away, and did not produce `.MuiFormHelperText-root.Mui-error` inline messages or `[role="alert"]` / `.Toastify__toast` toasts. Does the app show validation via custom red borders/text, or only after specific fields are touched? Mark this as a system bug. 
2. **List screen `Search` filter popovers:** Clicking `Search` on the 5 List screens opens a popover (`#filter-popover`) in a MUI Portal outside `<main>`, so its filter inputs were not captured in the `main`-scoped DOM JSON. Should we capture `#filter-popover` separately if we write List filter tests? Yes
3. **Unlabelled item-table cells:** In `Purchase Invoice Add/Edit` and `Purchase Order Add`, the `QTY`, `PRICE`, and `DISCOUNT` inputs/dropdowns inside table rows have no `<label>`, `aria-label`, or `placeholder`. The POMs currently locate them via `itemCell(rowIndex, colIndex)` and `getItemCellByHeader(rowIndex, columnHeader)`. Is that approach acceptable? Okay

---

## Purchase Invoice
### Purchase Invoice Add (`#/purchase/purchaseinvoice/1/add`)
1. **`Invoice No` field accepts invalid text:** `Invoice No *` is a `text` input and accepted `abc`, `-5`, and `!@#$%` during probing. Should `Invoice No` be restricted to positive integers/alphanumeric, or is free text expected? Free Text accepted
2. **`Round off` field accepts negative values:** The `Round off` (`number`) input accepted `-5`. Is negative round-off intentional (for rounding down), or should it be restricted? Negative is allowed
3. **`Is Flatted Discount` conditional fields:** Toggling `Is Flatted Discount` did not immediately reveal new controls in the initial DOM scan (possibly because it only activates discount controls or requires an item/vendor first). Which exact fields appear or unlock when `Is Flatted Discount` is checked? It shows a dropdown dependentant text box. In dropdown you can choose either % or amount. If % is selected it should not exceed 100 and if amount is selected there is only decimal field restriction
4. **Multi-currency (`Sakthi USD Customer` vs `Balaji`):** Selecting `Sakthi USD Customer` and `Balaji` auto-filled `Tax No` (`33RTHYU5678R5T` vs `33AAAAE7273Q1ZB`), `Purchase ID` (`8`), `Invoice Prefix` (`Invoice Number`), `Payment Terms` (`Due On Receipt days`), and `Cost Center*` (`Sivakasi`). Where is the currency indicator/conversion shown on the Purchase Invoice Add screen (header vs item totals)? In the sub total and Total you can see the currency. 

### Purchase Invoice Edit (`#/purchase/purchaseinvoice/1/edit/7`)
1. **`SAVE` click timed out after clearing required fields:** The initial screenshot ([purchase-invoice-edit.png](file:///c:/Users/varsh/Documents/Playwright%20Gemini/extraction/screenshots/purchase-invoice-edit.png)) loaded cleanly (Bill From = `Kannan`, Invoice No = `345`, Cost Center = `Sivakasi`), but clicking `SAVE` after clearing required fields timed out after 30s (likely blocked by a modal dialog or disabled state when clearing `Bill From *`). Can you confirm record `/edit/7` is still intact, and whether clearing `Bill From *` opens a confirmation dialog?  It opens a confirmation dialog stating something similar to  we should clear products as Vendor is getting changed

### Purchase Invoice View (`#/purchaseinvoice/1/view/7`)
1. **`Make Payment` button disabled:** On `/view/7`, `Make Payment` was `disabled: true` (probably because the invoice is already paid or settled). Which invoice ID should we use in tests to verify an active `Make Payment` flow?  /view/2 for Unpaid Invoices

---

## Purchase Payment
### Purchase Payment Add (`#/purchase/purchaseAdvPayReceipt/1/add`)
1. **Field label mismatch (`Customer Name *` vs `Vendor`):** `Purchase.txt` refers to this field as `Vendor`, but the UI labels it `Customer Name *` (placeholder `Customer Details`). Because of this, the automated `Sakthi USD Customer` / `Balaji` dependent-field check did not run on this screen. It is customer name
2. **Dependent fields after selecting `Customer Name *`:** Before selecting a customer, `Currency*` only showed 1 option (`INR` or default) and `Pending Purchase Order` table had no rows. Does selecting `Sakthi USD Customer` unlock `USD` in `Currency*`, filter `Accounts*` by currency, and populate `Pending Purchase Order` rows? Yes
3. **`Amount` field negative sign:** Typing `-5` into `Amount` resulted in `5` (the `-` was stripped). Is that expected?  Yes

### Purchase Payment View (`#/purchaseAdvPayReceipt/1/view/133`)
1. **Read-only layout:** Only `BACK` button is interactive; all values (`Date`, `Company Name`, `Customer Name`, `Account Name`, `Total Amount`, `Used Amount`, `Balance Amount`, `Payment Mode`, `Status`, `Prefix`, `Comments`) are plain text. Should the POM expose text getters for these fields? Yes

---

## Purchase Payment Return
### Purchase Payment Return Add (`#/purchase/purchasepaymentreturn/1/add`)
1. **No `Vendor` field — uses `Advance*` dropdown:** `Purchase.txt` mentions `Vendor`, but the form starts with `Advance*` (50+ options) followed by `Refund Date *`, `Balance Amount *`, `Amount *`, `Accounts*`, `Payment Mode*`, `Description`. How are `Sakthi USD Customer` / `Balaji` advances identified in `Advance*` (by customer name or advance code)? In the advance dropdown it shows customername-Amount (Advance) Eg: Kannan-25000.00(Advance)
2. **Balance Amount auto-fill:** Does selecting an `Advance*` entry auto-fill `Balance Amount *` (read-only) and restrict `Amount *` to `<= Balance Amount`?
Yes Autofill Balance amount and restrict Amount to be less than or equal to Balance Amount
---

## Goods Received Note (GRN)
### Goods Received Note Add (`#/purchase/goodsReceivedNote/1/add`)
1. **Currency / Vendor impact:** Selecting `Sakthi USD Customer` vs `Balaji` in `Supplier *` populated the supplier contact string and `Cost Center*` (`Sivakasi`). Are there any currency-specific fields on GRN, or is GRN quantity/UOM-only? No currency specific fields

### Goods Received Note Edit (`#/purchase/goodsReceivedNote/1/edit/3`)
1. **`SAVE` click timed out after clearing required fields:** The initial screenshot ([goods-received-note-edit.png](file:///c:/Users/varsh/Documents/Playwright%20Gemini/extraction/screenshots/goods-received-note-edit.png)) loaded cleanly (Supplier = `Test Cust mxi5j1`, Date = `2026/11/04`, Cost Center = `-Select Cost Center-`, item = `Car Wash Kit (CR-WASH)`), but clicking `SAVE` after clearing required fields timed out after 30s. Can you confirm record `/edit/3` is still intact? Yes

---

## Purchase Order
### Purchase Order Add (`#/purchase/purchaseestimate/1/add`)
1. **`Round off` field accepts negative values:** Same as Purchase Invoice Add (`-5` accepted). Yes
2. **`Is Flatted Discount` & `expand all`:** Neither revealed additional controls on initial empty load; do they require an item to be selected in `Search item...` first? It shows a dropdown dependentant text box. In dropdown you can choose either % or amount. If % is selected it should not exceed 100 and if amount is selected there is only decimal field restriction

Include a test case that converts Purchase Order to Invoice and check if all fields are mapped properly. 

