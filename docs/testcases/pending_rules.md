# Business Rules (Resolved from Pending Rules)

All previously pending rules have been answered and applied to the test suite:

1. **Duplicate Validation Across Masters (`Products`, `Services`, `UOM`, `Category`, `HSN Code`, `Tax`, `Tax Group`, `Bundle Configuration`)**:
   - **Resolved**: Saving a duplicate Name or SKU does **not** show any error (duplicates are allowed by the system).
2. **Delivery Challan Same Cost Center**:
   - **Resolved**: `From Cost Center*` and `To Cost Center*` **must be different**.
3. **Services HSN Code Validation**:
   - **Resolved**: `Services Add` `Enter HSN Code` must **reject non-numeric characters**.
4. **Numeric Decimal Precision**:
   - **Resolved**: `Purchase Price`, `Price(Without Tax Amount)`, `MRP`, `Margin %`, and `Tax %` allow **2 decimal places**; `Qty` allows up to **3 decimal places**.
5. **List Screen Delete Confirmation & In-Use Protection**:
   - **Resolved**: Deleting a referenced master record **soft-deletes** it.
6. **Products View Screen**:
   - **Resolved**: There is **no Edit button** on `Products View` (only `BACK` button).
