# Field & UI Improvement Suggestions

| Screen | What is already present | What can be enhanced |
|---|---|---|
| **All Add Screens (Cross-Screen)** | Clicking `SAVE` with empty required fields sets `aria-invalid="true"` (red border) on inputs | Add clear inline `.MuiFormHelperText-root.Mui-error` text under each invalid field and/or a summary toast alert explaining what is missing |
| **Products Add / Edit** | Label reads `Price(Without Tax Amount)` | Rename to `Sales Price (Without Tax Amount)` (missing `"Sales"` in front) so it clearly contrasts with `Purchase Price(Without Tax Amount)` |
| **Products Add / Edit** | `Opening Stock` and `Min Stock` appear as `spinbutton` with `required=false` in DOM | Mark both fields with `*` and `aria-required="true"` / `required` when `Track Stock` is enabled |
| **Products Edit** | 4 MUI Select comboboxes (`UOM`, `Category`, `Tax Preference`, `Tax`) have empty accessible `name` in DOM, and 2 file/button pairs lack labels | Add `aria-label` / `label` attributes to all MUI Select comboboxes and file upload buttons for accessibility and stable `getByRole`/`getByLabel` locators |
| **Services Add / Edit** | `Enter HSN Code` is a free-text `textbox` | Replace with a searchable `Select HSN Code` dropdown sourced from the HSN Code master (consistent with `Products Add`) |
| **Bundle Configuration Add / Edit** | Table UOM dropdown (`combobox#DIV`, 16 options) has no accessible label | Add `aria-label="UOM"` or column-associated label to the table cell combobox |
| **List Screens (All 9 Modules)** | Filter popover renders in a portal outside `main` | Ensure filter popover has `role="dialog"` with an accessible `aria-label` (e.g. `"Filter"`) and labelled inputs |
| **Bank & Cash Add/Edit Screens** | MUI Select comboboxes (`Currency`, `Paid Through*`, `Payment Mode*`, `Cost Center*`, `Prefix`, `Customer Name *`) have empty accessible names | Add explicit `aria-label` or `<label for>` associations so dropdowns are accessible and support `getByRole('combobox', { name })` |
| **Account Add / Edit** | Placeholder reads `Enter Intetnal Banking Url` | Fix spelling typo to `Enter Internal Banking URL` |
| **Account Edit** | `Parent Account ID` and `Parent Acode` are editable unlabelled numeric fields | Make both fields read-only (`disabled` / `readOnly`) and associate proper labels |
| **Credit Note Add** | `Pending Invoice` table first column header reads `Purchase Invoice Date` | Rename header to `Sales Invoice Date` or `Invoice Date` |
| **Debit Note Add / Credit Note Add** | Save toast displays raw key `operation-successful` | Replace with human-readable message (e.g., `"Debit Note saved successfully"` / `"Credit Note saved successfully"`) |
