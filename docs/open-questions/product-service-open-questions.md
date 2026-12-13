# Open Questions & Doubts (Grouped by Screen)

All 28 screens loaded with `status: OK`. Below are the unclear behaviors, conditional fields, master-data dependencies, and UI/validation anomalies found during extraction.

---

## General / Cross-Screen
1. **No visible validation text on empty `SAVE`**: Across all 9 Add screens, clicking `SAVE` with an empty form turned required inputs red (`aria-invalid="true"`), but **no inline error message text and no toast alert** appeared. Should automated tests only assert `aria-invalid="true"`, or is there a bug where helper text / toast messages are missing? Yes. 

---

## Products (`products-add`, `products-edit`, `products-view`, `products-list`)
1. **Tax Preference* extra `"Select"` option**: `Tax Preference*` shows `Select Tax Preference` (disabled) AND an enabled `"Select"` option alongside `Non Taxable`, `Taxable`, `Out of Scope`, and `Non-GST Supply` (note the hyphen in `Non-GST Supply`). Is `"Select"` a bug, or does it mean "none"? Mark select as a bug
2. **Conditional `Tax*` and `Exemption reason` fields**: `Tax*` is hidden on `Products Add` by default (it appeared on `Products Edit` with 2 options). When `Tax Preference*` is set to `Taxable`, which exact `Tax*` options load (from Tax or Tax Group)? When `Non Taxable` is chosen, what is the exact label and type of the `Exemption reason` field?  Tax shows only when taxable is selected. It lists only from the tax group. When Non Taxable is chosen Exemption Reason textarea will be shown
3. **`Track Stock` conditional fields (`Opening Stock`, `Min Stock`)**: Toggling `Track Stock` revealed `Opening Stock` and `Min Stock` as numeric `spinbutton` inputs with `required=false` in the DOM, whereas your notes mention "2 mandatory checkbox will be shown - Opening Stock and Min Stock". Are they supposed to be mandatory numeric inputs, and is `Opening Stock` intentionally hidden on `Products Edit`? Yes. It is intentionally hidden
4. **Price & Margin auto-calculation**: The field labels in the DOM are `Purchase Price(Without Tax Amount)`, `Price(Without Tax Amount)`, `Enter the MRP`, and `Enter Margin Percentage`. Which exact fields trigger the auto-calculation, and does `Price(Without Tax Amount)` overwrite `Margin %` or vice-versa on blur?  `Price(Without Tax Amount)` overwrite `Margin %` or vice-versa. Also mention Price (Without Tax Amount) missing Sales in the front. It should have been Sales Price (Without Tax Amount)
5. **Edit-only `Levels` (`Wholesale` / `Retail`)**: On `Products Edit`, `Wholesale` and `Retail` appear, and 4 MUI Select comboboxes have empty accessible names. Are `Levels` prices optional or required when editing a product, and can multiple price levels be added? Only the price for WHolesale and Retail can be added. Also they are non mandatory. 
6. **Master dependencies & duplicates**: `UOM*` (16 options) and `Category` (14 options) show duplicate/test entries (e.g., `Kg` twice, `Spare Parts` twice). Should tests pick by exact unique name or create fresh master records first? Create fresh Master records and use them

---

## Services (`services-add`, `services-edit`, `services-list`)
1. **HSN Code field type difference**: On `Products Add`, `Select HSN Code` is a dropdown (3 options), whereas on `Services Add`, `Enter HSN Code` is a free-text input. Is `Services Add` supposed to use the HSN Code master dropdown, or is free text intentional? It is Free Text intentional. However list them as changes required. 
2. **Missing Sales/Purchase Account & Tax fields**: `Services Add` only marked `Enter Name`, `Enter the SKU`, `Enter HSN Code`, `Enter Sales Price`, and `Enter Purchase Price` as invalid on empty `SAVE`. Are `UOM` (not marked `*`), `Tax`, and `Sales/Purchase Account` optional or hidden on Services? Not needed for Service
3. **Add vs Edit control count**: `Services Add` has 10 controls while `Services Edit` has 9. Which control is only on Add (e.g. `RESET` or a conditional field)? SKU added in the service becomes non editable while choosing Edit. 

---

## UOM (`uom-add`, `uom-edit`, `uom-list`)
1. **Empty `SAVE` validation**: Only `Enter Name` was marked `aria-invalid="true"`. Are there any other fields (like short code / symbol / decimal precision) that are optional or conditionally required? OPtional

---

## Bundle Configuration (`bundle-config-add`, `bundle-config-edit`, `bundle-config-list`)
1. **Unlabelled table dropdown (`combobox#DIV`, 16 options)**: In the bundle items table, there is a dropdown with 16 options (likely UOM) that has no accessible label. Should we confirm it is `UOM` and whether it auto-fills when `Search Product` (52 options) is selected?  Yes it is UOM and fills automatically when Product is selected
2. **Add vs Edit control count**: `Bundle Configuration Add` has 9 controls vs 7 on `Edit`. Are there extra action buttons (like `+ Add More` / `RESET`) only on Add? Yes

---

## HSN Code (`hsn-code-add`, `hsn-code-edit`, `hsn-code-list`)
1. **`Type*` dropdown (3 options)**: What are the business rules for each `Type*` option (e.g. Goods vs Services), and does changing `Type*` show/hide any fields? Type shows 2 options Product and Service and both does not change any fields
2. **Format validation**: Does `Enter HSN Code` enforce numeric-only or 4/6/8-digit length rules on save? Enforce Numeric only No length rules

---

## Tax Group (`tax-group-add`, `tax-group-edit`, `tax-group-list`)
1. **Different option counts on Add vs Edit**: `Select Intra Group` and `Select Inter Group` each had 6 options on `Tax Group Add`, but 4 and 5 options on `Tax Group Edit`. Why do the available tax group options differ between Add and Edit? As per Indian Accounting Law Intra group maps a SGST and CGST and Inter Group maps IGST. Therefore in Edit the mapped taxes from the list are not shown which is why you get 4 and 5 in the options
2. **Required fields vs Tax %**: Empty `SAVE` marked `Enter Name`, `Enter Tax No`, and `Enter Tax %` invalid, while `Select Intra Group` and `Select Inter Group` were not marked invalid. Are Intra/Inter Group optional or only required for specific `Tax Type*` values? They are required

---

## Tax (`tax-add`, `tax-edit`, `tax-list`)
1. **`Tax Type*` (4 options)**: Does selecting different `Tax Type*` values enable/disable `Enter Tax %` or reveal extra fields? No. 

---

## Category (`category-add`, `category-edit`, `category-list`)
1. **Add vs Edit control count**: `Category Add` has 5 controls while `Category Edit` has 7. What are the 2 extra controls on `Category Edit` (e.g. status toggle or parent category)? In Edit Category we have an option to upload images

---

## Delivery Challan (`delivery-challan-add`, `delivery-challan-edit`, `delivery-challan-list`)
1. **Negative `Qty` accepted**: The numeric `Qty` field accepted `"-5"` without blocking or clearing it. Is negative quantity supposed to be rejected at input time or only on `SAVE`? Negative Qty is sipposed to be rejected
2. **`From Cost Center*` and `To Cost Center*` validation**: Both have `*` in their label (4 options each), yet empty `SAVE` only marked `Product list...`, `Qty`, and `Uom Details...` as `aria-invalid="true"`. Do `From Cost Center*` and `To Cost Center*` have pre-selected defaults, or is validation missing on them? Validation is missing on them
3. **`Uom Details...` (15 options)**: Does `Uom Details...` filter/auto-populate based on the selected item in `Product list...` (53 options), or does it always show all UOMs? Based on the selected items. 


