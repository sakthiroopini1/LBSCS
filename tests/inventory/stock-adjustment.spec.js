import { test, expect } from '@playwright/test';
import { login, openScreen, expectListScreen, expectDateEmpty, closeColumnsPanel, rows, num, dateStr, headers, colValues, openFilter, applySearch, selectOption, pickDay, pickProduct, createEntry, } from '../../utils/inventoryHelpers';
import { D } from '../../test-data/inventory/inventoryTestData';
test.describe('Stock Adjustment', () => {
    test.beforeEach(async ({ page }) => {
        await login(page);
        await openScreen(page, 'Stock Adjustment');
    });
    test('[INV-ADJ-01] Stock Adjustment list layout', async ({ page }) => {
        await expectListScreen(page, 'Stock Adjustment');
        const h = await headers(page);
        for (const c of ['ID', 'COST CENTER', 'PRODUCT NAME', 'DATE', 'SKU', 'UOM', 'QUANTITY'])
            expect(h).toContain(c);
        await expect(page.getByRole('button', { name: '+ Add New' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Search' }).first()).toBeVisible();
    });
    test('[INV-ADJ-02] List shows the newest entry first', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        const ids = (await colValues(page, 'ID')).map(num);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });
    test('[INV-ADJ-03] DATE column uses YYYY/MM/DD', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        (await colValues(page, 'DATE')).forEach((d) => expect(d).toMatch(/^\d{4}\/\d{2}\/\d{2}$/));
    });
    test('[INV-ADJ-04] Filter the list by Cost Center', async ({ page }) => {
        await openFilter(page);
        await selectOption(page, 'All Cost Center', D.costCenter);
        await applySearch(page);
        (await colValues(page, 'COST CENTER')).forEach((v) => expect(v).toBe(D.costCenter));
    });
    test('[INV-ADJ-05] Stock Adjustment Add screen layout', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await expect(page.getByRole('heading', { name: 'Stock Adjustment Add' })).toBeVisible();
        await expectDateEmpty(page);
        await expect(page.getByText(D.costCenter).first()).toBeVisible();
        await expect(page.getByPlaceholder('Product Name').first()).toBeVisible();
        await expect(page.getByPlaceholder('Qty').first()).toBeVisible();
        for (const b of ['+ Add More', 'RESET', 'SAVE', 'BACK'])
            await expect(page.getByRole('button', { name: b })).toBeVisible();
    });
    test('[INV-ADJ-06] Save an empty form', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page.getByRole('heading', { name: 'Stock Adjustment Add' })).toBeVisible();
    });
    test('[INV-ADJ-07] Selecting a product fills SKU and UOM', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await expect(page.getByText(D.costCenter).first()).toBeVisible();
        await pickProduct(page, 0, D.stockProduct);
        await expect(page.getByPlaceholder('Sku').first()).toHaveValue(D.stockSku);
        const itemRow = page.getByRole('row').filter({ has: page.getByPlaceholder('Qty') });
        await expect(itemRow.locator('[role="combobox"]').last()).not.toHaveText('UOM');
    });
    test('[INV-ADJ-08] Add one product (happy path)', async ({ page }) => {
        await createEntry(page, 'Stock Adjustment', [{ product: D.stockProduct, qty: D.qty }]);
        await expect(rows(page).first()).toBeVisible();
        expect((await colValues(page, 'PRODUCT NAME'))[0]).toContain(D.stockProduct.split(' (')[0]);
        expect((await colValues(page, 'QUANTITY'))[0]).toBe(D.qty);
        expect((await colValues(page, 'DATE'))[0]).toBe(dateStr(D.day));
    });
    test('[INV-ADJ-09] Add three products in one entry', async ({ page }) => {
        const items = [
            { product: D.stockProduct, qty: D.qty },
            { product: D.secondProduct, qty: D.qty },
            { product: D.adjustmentThirdProduct, qty: D.qty },
        ];
        await createEntry(page, 'Stock Adjustment', items);
        await expect(rows(page).nth(2)).toBeVisible();
        const top3 = (await colValues(page, 'PRODUCT NAME')).slice(0, 3).join('|');
        for (const i of items)
            expect(top3).toContain(i.product.split(' (')[0]);
        (await colValues(page, 'QUANTITY')).slice(0, 3).forEach((q) => expect(q).toBe(D.qty));
    });
    test('[INV-ADJ-10] Decimal quantity is accepted', async ({ page }) => {
        await createEntry(page, 'Stock Adjustment', [{ product: D.stockProduct, qty: D.decimalQty }]);
        await expect(rows(page).first()).toBeVisible();
        expect((await colValues(page, 'QUANTITY'))[0]).toBe(D.decimalQty);
    });
    test('[INV-ADJ-11] Negative quantity is rejected', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await pickDay(page, D.day);
        await pickProduct(page, 0, D.stockProduct);
        await page.getByPlaceholder('Qty').first().fill('-5');
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page.getByRole('heading', { name: 'Stock Adjustment Add' })).toBeVisible();
    });
    test('[INV-ADJ-12] Zero quantity is rejected', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await pickDay(page, D.day);
        await pickProduct(page, 0, D.stockProduct);
        await page.getByPlaceholder('Qty').first().fill('0');
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page.getByRole('heading', { name: 'Stock Adjustment Add' })).toBeVisible();
    });
    test('[INV-ADJ-13] Letters are not accepted in Qty', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        const qty = page.getByPlaceholder('Qty').first();
        await qty.fill('abc').catch(() => undefined);
        await expect(qty).not.toHaveValue('abc');
    });
    test('[INV-ADJ-14] Save a product without quantity', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await pickDay(page, D.day);
        await pickProduct(page, 0, D.stockProduct);
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page.getByRole('heading', { name: 'Stock Adjustment Add' })).toBeVisible();
    });
    test('[INV-ADJ-15] Save a quantity without product', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await pickDay(page, D.day);
        await page.getByPlaceholder('Qty').first().fill(D.qty);
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page.getByRole('heading', { name: 'Stock Adjustment Add' })).toBeVisible();
    });
    test('[INV-ADJ-16] Save without a date', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await pickProduct(page, 0, D.stockProduct);
        await page.getByPlaceholder('Qty').first().fill(D.qty);
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page.getByRole('heading', { name: 'Stock Adjustment Add' })).toBeVisible();
    });
    test('[INV-ADJ-17] + Add More adds a row and the red X removes it', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await expect(page.getByPlaceholder('Qty')).toHaveCount(1);
        await page.getByRole('button', { name: '+ Add More' }).click();
        await expect(page.getByPlaceholder('Qty')).toHaveCount(2);
        await page.getByRole('row').filter({ has: page.getByPlaceholder('Qty') }).last().getByRole('button').last().click();
        await expect(page.getByPlaceholder('Qty')).toHaveCount(1);
    });
    test('[INV-ADJ-18] RESET clears the form', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await pickProduct(page, 0, D.stockProduct);
        await page.getByPlaceholder('Qty').first().fill(D.qty);
        await page.getByRole('button', { name: 'RESET' }).click();
        await expect(page.getByPlaceholder('Qty').first()).toHaveValue('');
        await expect(page.getByPlaceholder('Product Name').first()).toHaveValue('');
    });
    test('[INV-ADJ-19] BACK returns to the list without saving', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        const firstId = (await colValues(page, 'ID'))[0];
        await page.getByRole('button', { name: '+ Add New' }).click();
        await pickProduct(page, 0, D.stockProduct);
        await page.getByPlaceholder('Qty').first().fill(D.qty);
        await page.getByRole('button', { name: 'BACK' }).click();
        await expectListScreen(page, 'Stock Adjustment');
        await expect(rows(page).first()).toBeVisible();
        expect((await colValues(page, 'ID'))[0]).toBe(firstId);
    });
    test('[INV-ADJ-20] Hide a column from the Columns panel', async ({ page }) => {
        await page.getByRole('button', { name: 'Columns' }).click();
        await page.getByRole('checkbox', { name: 'PRODUCT NAME', exact: true }).uncheck();
        await closeColumnsPanel(page);
        expect(await headers(page)).not.toContain('PRODUCT NAME');
    });
});
