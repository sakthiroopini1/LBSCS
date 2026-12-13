import { test, expect } from '@playwright/test';
import { login, openScreen, pickProductFilter, rows, num, colValues, openFilter, applySearch, createEntry, createTransit, actOnTopTransit, statusOf, stockOf, traceCount, } from '../../utils/inventoryHelpers';
import { D } from '../../test-data/inventory/inventoryTestData';
test.describe('Cross-module (stock impact)', () => {
    test.beforeEach(async ({ page }) => {
        await login(page);
    });
    test('[INV-E2E-01] Stock Adjustment adds to stock', async ({ page }) => {
        const before = await stockOf(page, D.stockSku, D.costCenter);
        await openScreen(page, 'Stock Adjustment');
        await createEntry(page, 'Stock Adjustment', [{ product: D.stockProduct, qty: D.qty }]);
        expect(await stockOf(page, D.stockSku, D.costCenter)).toBe(before + Number(D.qty));
    });
    test('[INV-E2E-02] Stock Wastage reduces stock', async ({ page }) => {
        const before = await stockOf(page, D.stockSku, D.costCenter);
        await openScreen(page, 'Stock Wastage');
        await createEntry(page, 'Stock Wastage', [{ product: D.stockProduct, qty: D.qty }]);
        expect(await stockOf(page, D.stockSku, D.costCenter)).toBe(before - Number(D.qty));
    });
    test('[INV-E2E-03] Accepted Adjustment transit does not change stock', async ({ page }) => {
        const before = await stockOf(page, D.transitSku, D.mainBranch);
        await openScreen(page, 'Inventory Transit');
        await createTransit(page, { type: 'Adjustment', items: [{ product: D.transitProduct, qty: D.qty }] });
        await actOnTopTransit(page, 'Accept');
        await expect(page.getByText('Inventory Transit Updated')).toBeVisible();
        expect(await stockOf(page, D.transitSku, D.mainBranch)).toBe(before);
    });
    test('[INV-E2E-04] Accepted Wastage transit does not change stock', async ({ page }) => {
        const before = await stockOf(page, D.transitSku, D.mainBranch);
        await openScreen(page, 'Inventory Transit');
        await createTransit(page, { type: 'Wastage', items: [{ product: D.transitProduct, qty: D.qty }] });
        await actOnTopTransit(page, 'Accept');
        await expect(page.getByText('Inventory Transit Updated')).toBeVisible();
        expect(await stockOf(page, D.transitSku, D.mainBranch)).toBe(before);
    });
    test('[INV-E2E-05] Rejected transit does not change stock', async ({ page }) => {
        const before = await stockOf(page, D.transitSku, D.mainBranch);
        await openScreen(page, 'Inventory Transit');
        for (const type of ['Adjustment', 'Wastage']) {
            await createTransit(page, { type, items: [{ product: D.transitProduct, qty: D.qty }] });
            const id = await actOnTopTransit(page, 'Reject');
            await expect.poll(() => statusOf(page, id)).toBe('Rejected');
        }
        expect(await stockOf(page, D.transitSku, D.mainBranch)).toBe(before);
    });
    test('[INV-E2E-06] Stock Adjustment creates a Stock Trace entry', async ({ page }) => {
        const before = await traceCount(page, D.stockProduct);
        await openScreen(page, 'Stock Adjustment');
        await createEntry(page, 'Stock Adjustment', [{ product: D.stockProduct, qty: D.qty }]);
        expect(await traceCount(page, D.stockProduct)).toBe(before + 1);
    });
    test('[INV-E2E-07] Stock Wastage creates a Stock Trace entry', async ({ page }) => {
        const before = await traceCount(page, D.stockProduct);
        await openScreen(page, 'Stock Wastage');
        await createEntry(page, 'Stock Wastage', [{ product: D.stockProduct, qty: D.qty }]);
        expect(await traceCount(page, D.stockProduct)).toBe(before + 1);
    });
    test('[INV-E2E-08] Accepted transit does not create a Stock Trace entry', async ({ page }) => {
        const before = await traceCount(page, D.transitProduct);
        await openScreen(page, 'Inventory Transit');
        await createTransit(page, { type: 'Adjustment', items: [{ product: D.transitProduct, qty: D.qty }] });
        await actOnTopTransit(page, 'Accept');
        await expect(page.getByText('Inventory Transit Updated')).toBeVisible();
        expect(await traceCount(page, D.transitProduct)).toBe(before);
    });
    test('[INV-E2E-09] CURRENT STOCK in Exceed Min list matches Inventory Stock', async ({ page }) => {
        await openScreen(page, 'Exceed Min Stock Product');
        await openFilter(page);
        await pickProductFilter(page, 'Product Name', D.traceProduct);
        await applySearch(page);
        test.skip((await rows(page).count()) === 0, 'Product is not at minimum stock');
        const sku = (await colValues(page, 'SKU'))[0];
        const cc = (await colValues(page, 'COST CENTER'))[0];
        const current = num((await colValues(page, 'CURRENT STOCK'))[0]);
        expect(await stockOf(page, sku, cc)).toBeCloseTo(current, 0);
    });
});
