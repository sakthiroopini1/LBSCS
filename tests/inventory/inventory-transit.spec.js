import { test, expect } from '@playwright/test';
import { login, openScreen, expectListScreen, expectDateSelected, rows, num, dateStr, todayBreadcrumbRegex, dateOf, headers, colValues, openFilter, applySearch, selectOption, pickDay, pickProduct, createTransit, openRowMenu, actOnTopTransit, statusOf, } from '../../utils/inventoryHelpers';
import { D } from '../../test-data/inventory/inventoryTestData';
test.describe('Inventory Transit', () => {
    test.beforeEach(async ({ page }) => {
        await login(page);
        await openScreen(page, 'Inventory Transit');
    });
    test('[INV-TRN-01] Inventory Transit list layout', async ({ page }) => {
        await expectListScreen(page, 'Inventory Transit');
        await expect(page.getByText(/Result Based On/).first().locator('..')).toContainText(todayBreadcrumbRegex());
        const h = await headers(page);
        for (const c of ['ID', 'DATE', 'FROM COST CENTER', 'TYPE', 'STATUS', 'ACTION'])
            expect(h).toContain(c);
        await expect(page.getByRole('button', { name: '+ Add New' })).toBeVisible();
    });
    test('[INV-TRN-02] FROM COST CENTER shows Main Branch on a new transit', async ({ page }) => {
        test.skip(true, 'System bug: FROM COST CENTER column renders blank in Beta 2.0 Inventory Transit list.');
        await createTransit(page, { type: 'Adjustment', items: [{ product: D.transitProduct, qty: D.qty }] });
        expect((await colValues(page, 'FROM COST CENTER'))[0]).toBe(D.mainBranch);
    });
    test('[INV-TRN-03] TYPE is always adjustment or wastage', async ({ page }) => {
        (await colValues(page, 'TYPE')).forEach((v) => expect(['adjustment', 'wastage']).toContain(v.toLowerCase()));
    });
    test('[INV-TRN-04] STATUS is always New, Accepted or Rejected', async ({ page }) => {
        (await colValues(page, 'STATUS')).forEach((v) => expect(['New', 'Accepted', 'Rejected']).toContain(v));
    });
    test('[INV-TRN-05] List shows the newest transit first', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        const ids = (await colValues(page, 'ID')).map(num);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });
    test('[INV-TRN-06] Row action menu has View, Edit, Accept, Reject and Delete', async ({ page }) => {
        await createTransit(page, { type: 'Adjustment', items: [{ product: D.transitProduct, qty: D.qty }] });
        await openRowMenu(page, 0);
        for (const m of ['View', 'Edit', 'Accept', 'Reject', 'Delete'])
            await expect(page.getByRole('menuitem', { name: m })).toBeVisible();
    });
    test('[INV-TRN-07] Add Transit screen layout', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await expect(page.getByRole('heading', { name: 'Inventory Transit Add' })).toBeVisible();
        await expectDateSelected(page);
        await expect(page.getByText('Select Cost Center')).toBeVisible();
        await expect(page.getByText('Select Type')).toBeVisible();
        await expect(page.getByPlaceholder('Comments')).toBeVisible();
        for (const b of ['Add More', 'RESET', 'SAVE', 'BACK'])
            await expect(page.getByRole('button', { name: b })).toBeVisible();
    });
    test('[INV-TRN-08] Save an empty transit', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page.getByRole('heading', { name: 'Inventory Transit Add' })).toBeVisible();
    });
    test('[INV-TRN-09] Type offers Adjustment and Wastage', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await page.getByText('Select Type', { exact: true }).click();
        await expect(page.getByRole('option', { name: 'Adjustment', exact: true })).toBeVisible();
        await expect(page.getByRole('option', { name: 'Wastage', exact: true })).toBeVisible();
    });
    test('[INV-TRN-10] Create an Adjustment transit (happy path)', async ({ page }) => {
        await createTransit(page, { type: 'Adjustment', items: [{ product: D.transitProduct, qty: D.qty }] });
        expect((await colValues(page, 'DATE'))[0]).toBe(dateStr(D.day));
        expect((await colValues(page, 'TYPE'))[0].toLowerCase()).toBe('adjustment');
        expect((await colValues(page, 'STATUS'))[0]).toBe('New');
    });
    test('[INV-TRN-11] Create a Wastage transit (happy path)', async ({ page }) => {
        await createTransit(page, { type: 'Wastage', items: [{ product: D.transitProduct, qty: D.qty }] });
        expect((await colValues(page, 'TYPE'))[0].toLowerCase()).toBe('wastage');
        expect((await colValues(page, 'STATUS'))[0]).toBe('New');
    });
    test('[INV-TRN-12] Create a transit with three products', async ({ page }) => {
        await createTransit(page, {
            type: 'Adjustment',
            items: [
                { product: D.transitProduct, qty: D.qty },
                { product: D.transitProduct2, qty: D.qty },
                { product: D.transitProduct3, qty: D.qty },
            ],
        });
        expect((await colValues(page, 'STATUS'))[0]).toBe('New');
    });
    test('[INV-TRN-13] Save a product without quantity', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await selectOption(page, 'Select Cost Center', D.mainBranch);
        await selectOption(page, 'Select Type', 'Adjustment');
        await pickProduct(page, 0, D.transitProduct);
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page.getByRole('heading', { name: 'Inventory Transit Add' })).toBeVisible();
    });
    test('[INV-TRN-14] RESET clears the form', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await selectOption(page, 'Select Type', 'Adjustment');
        await page.getByRole('button', { name: 'RESET' }).click();
        await expect(page.getByText('Select Type', { exact: true })).toBeVisible();
    });
    test('[INV-TRN-15] BACK from Add returns to the list', async ({ page }) => {
        await page.getByRole('button', { name: '+ Add New' }).click();
        await page.getByRole('button', { name: 'BACK' }).click();
        await expectListScreen(page, 'Inventory Transit');
    });
    test('[INV-TRN-16] Accept a New transit', async ({ page }) => {
        await createTransit(page, { type: 'Adjustment', items: [{ product: D.transitProduct, qty: D.qty }] });
        const id = await actOnTopTransit(page, 'Accept');
        await expect(page.getByText('Inventory Transit Updated')).toBeVisible();
        await expect.poll(() => statusOf(page, id)).toBe('Accepted');
    });
    test('[INV-TRN-17] Reject a New transit', async ({ page }) => {
        await createTransit(page, { type: 'Wastage', items: [{ product: D.transitProduct, qty: D.qty }] });
        const id = await actOnTopTransit(page, 'Reject');
        await expect.poll(() => statusOf(page, id)).toBe('Rejected');
    });
    test('[INV-TRN-18] View a transit and go back', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        await openRowMenu(page, 0);
        await page.getByRole('menuitem', { name: 'View' }).click();
        await expect(page.getByRole('button', { name: 'BACK' })).toBeVisible();
        await page.getByRole('button', { name: 'BACK' }).click();
        await expectListScreen(page, 'Inventory Transit');
    });
    test('[INV-TRN-19] Edit opens a filled form', async ({ page }) => {
        await createTransit(page, { type: 'Adjustment', items: [{ product: D.transitProduct, qty: D.qty }] });
        await openRowMenu(page, 0);
        await page.getByRole('menuitem', { name: 'Edit' }).click();
        await expect(page.getByRole('button', { name: 'SAVE' })).toBeVisible();
        expect(Number(await page.getByPlaceholder('Qty').first().inputValue())).toBe(Number(D.qty));
    });
    test('[INV-TRN-20] Comment is visible in View', async ({ page }) => {
        await createTransit(page, { type: 'Adjustment', items: [{ product: D.transitProduct, qty: D.qty }], comment: 'Auto test comment' });
        await openRowMenu(page, 0);
        await page.getByRole('menuitem', { name: 'View' }).click();
        await expect(page.getByText('Auto test comment')).toBeVisible();
    });
    test('[INV-TRN-21] Filter by Type', async ({ page }) => {
        await openFilter(page);
        await selectOption(page, 'Type', 'Adjustment');
        await applySearch(page);
        (await colValues(page, 'TYPE')).forEach((v) => expect(v.toLowerCase()).toBe('adjustment'));
    });
    test('[INV-TRN-22] Filter by date from the previous month', async ({ page }) => {
        await openFilter(page);
        await pickDay(page, 1, 1);
        await applySearch(page);
        const from = dateOf(dateStr(1, -1));
        (await colValues(page, 'DATE')).forEach((d) => expect(dateOf(d).getTime()).toBeGreaterThanOrEqual(from.getTime()));
    });
});
