import { test, expect } from '@playwright/test';
import { login, openScreen, expectListScreen, closeColumnsPanel, pickProductFilter, rows, num, headers, colValues, openFilter, applySearch, } from '../../utils/inventoryHelpers';
import { D } from '../../test-data/inventory/inventoryTestData';
test.describe('Exceed Min Stock Product', () => {
    test.beforeEach(async ({ page }) => {
        await login(page);
        await openScreen(page, 'Exceed Min Stock Product');
    });
    test('[INV-EXC-01] Exceed Min Stock Product layout', async ({ page }) => {
        await expectListScreen(page, 'Exceed Min Stock Product');
        const h = await headers(page);
        for (const c of ['ID', 'PRODUCT NAME', 'COST CENTER', 'SKU', 'MINIMUM QUANTITY', 'CURRENT STOCK'])
            expect(h).toContain(c);
        await expect(page.getByRole('button', { name: 'PRINT' })).toBeVisible();
    });
    test('[INV-EXC-02] Only products at or below minimum stock are listed', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        const current = (await colValues(page, 'CURRENT STOCK')).map(num);
        const minimum = (await colValues(page, 'MINIMUM QUANTITY')).map(num);
        current.forEach((c, i) => expect(c, `row ${i + 1}`).toBeLessThanOrEqual(minimum[i]));
    });
    test('[INV-EXC-03] A product repeats only for different cost centers', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        const ids = await colValues(page, 'ID');
        const ccs = await colValues(page, 'COST CENTER');
        const keys = ids.map((v, i) => `${v}|${ccs[i]}`);
        expect(new Set(keys).size).toBe(keys.length);
    });
    test('[INV-EXC-04] List is ordered by ID ascending', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        const ids = (await colValues(page, 'ID')).map(num);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });
    test('[INV-EXC-05] Filter by Product Name', async ({ page }) => {
        await openFilter(page);
        await pickProductFilter(page, 'Product Name', D.traceProduct);
        await applySearch(page);
        (await colValues(page, 'PRODUCT NAME')).forEach((v) => expect(v).toContain('AC Cabin Filter'));
    });
    test('[INV-EXC-06] Reset clears the Product Name filter', async ({ page }) => {
        await openFilter(page);
        await pickProductFilter(page, 'Product Name', D.traceProduct);
        await page.getByRole('button', { name: 'Reset' }).click();
        await openFilter(page);
        await expect(page.getByPlaceholder('Product Name')).toHaveValue('');
    });
    test('[INV-EXC-07] Hide a column from the Columns panel', async ({ page }) => {
        await page.getByRole('button', { name: 'Columns' }).click();
        await page.getByRole('checkbox', { name: 'COST CENTER', exact: true }).uncheck();
        await closeColumnsPanel(page);
        expect(await headers(page)).not.toContain('COST CENTER');
    });
    test('[INV-EXC-08] Print works without error', async ({ page }) => {
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        const popup = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
        await page.getByRole('button', { name: 'Print' }).click();
        await popup;
        expect(errors).toEqual([]);
    });
});
