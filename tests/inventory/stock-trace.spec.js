import { test, expect } from '@playwright/test';
import { login, openScreen, expectListScreen, expectDateEmpty, expectDateSelected, closeColumnsPanel, pickProductFilter, rows, num, dateStr, today, todayBreadcrumbRegex, dateOf, headers, colValues, openFilter, applySearch, selectOption, pickDay, } from '../../utils/inventoryHelpers';
import { D } from '../../test-data/inventory/inventoryTestData';
test.describe('Stock Trace', () => {
    test.beforeEach(async ({ page }) => {
        await login(page);
        await openScreen(page, 'Stock Trace');
    });
    test('[INV-TRC-01] Stock Trace list layout', async ({ page }) => {
        await expectListScreen(page, 'Stock Trace');
        await expect(page.getByText(/Result Based On/).first().locator('..')).toContainText(todayBreadcrumbRegex());
        const h = await headers(page);
        for (const c of ['ID', 'PRODUCT NAME', 'UPDATED BY', 'COST CENTER', 'SKU', 'UOM NAME', 'DESCRIPTION'])
            expect(h).toContain(c);
        await expect(page.getByRole('button', { name: 'PRINT' })).toBeVisible();
    });
    test('[INV-TRC-02] Filter panel fields and defaults', async ({ page }) => {
        await openFilter(page);
        await expectDateEmpty(page, 'From Date');
        await expectDateSelected(page);
        await expect(page.getByPlaceholder('Product Details')).toBeVisible();
        await expect(page.getByText('All Cost Center', { exact: true })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
    });
    test('[INV-TRC-03] Every entry has a description', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        (await colValues(page, 'DESCRIPTION')).forEach((d, i) => expect(d, `row ${i + 1}`).not.toBe(''));
    });
    test('[INV-TRC-04] UOM NAME is filled on every entry', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        const uoms = await colValues(page, 'UOM NAME');
        const descriptions = await colValues(page, 'DESCRIPTION');
        uoms.forEach((u, i) => {
            if (!/opening stock/i.test(descriptions[i]))
                expect(u, `row ${i + 1}`).not.toBe('');
        });
    });
    test('[INV-TRC-05] List is ordered by ID ascending', async ({ page }) => {
        await expect(rows(page).first()).toBeVisible();
        const ids = (await colValues(page, 'ID')).map(num);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });
    test('[INV-TRC-06] Filter by Product Details', async ({ page }) => {
        for (const product of [D.traceProduct, D.traceProduct2]) {
            await openFilter(page);
            await pickProductFilter(page, 'Product Details', product);
            await applySearch(page);
            if ((await rows(page).count()) > 0) {
                const expected = product.split(' (')[0];
                (await colValues(page, 'PRODUCT NAME')).forEach((v) => expect(v).toContain(expected));
            } else {
                await expect(page.getByText(/No (rows|results found)/i).first()).toBeVisible();
            }
            await openFilter(page);
            await page.getByRole('button', { name: 'Reset' }).click();
        }
    });
    test('[INV-TRC-07] Filter by Cost Center', async ({ page }) => {
        await openFilter(page);
        await selectOption(page, 'All Cost Center', D.mainBranch);
        await applySearch(page);
        if ((await rows(page).count()) > 0) {
            (await colValues(page, 'COST CENTER')).forEach((v) => expect(v).toBe(D.mainBranch));
        } else {
            await expect(page.getByText(/No (rows|results found)/i).first()).toBeVisible();
        }
    });
    test('[INV-TRC-08] From Date keeps entries inside the date range', async ({ page }) => {
        await openFilter(page);
        await pickDay(page, 1);
        await applySearch(page);
        const from = dateOf(dateStr(1));
        const to = dateOf(today());
        for (const d of await colValues(page, 'DESCRIPTION')) {
            const m = d.match(/(\d{4}\/\d{2}\/\d{2}|\d{2}\/\d{2}\/\d{4})\s*$/);
            if (!m)
                continue;
            const t = dateOf(m[1]).getTime();
            expect(t, d).toBeGreaterThanOrEqual(from.getTime());
            expect(t, d).toBeLessThanOrEqual(to.getTime());
        }
    });
    test('[INV-TRC-09] Reset clears the filters', async ({ page }) => {
        await openFilter(page);
        await pickDay(page, 1);
        await pickProductFilter(page, 'Product Details', D.traceProduct);
        await page.getByRole('button', { name: 'Reset' }).click();
        await openFilter(page);
        await expectDateEmpty(page, 'From Date');
        await expect(page.getByPlaceholder('Product Details')).toHaveValue('');
    });
    test('[INV-TRC-10] Hide a column from the Columns panel', async ({ page }) => {
        await page.getByRole('button', { name: 'Columns' }).click();
        await page.getByRole('checkbox', { name: 'DESCRIPTION', exact: true }).uncheck();
        await closeColumnsPanel(page);
        expect(await headers(page)).not.toContain('DESCRIPTION');
    });
    test('[INV-TRC-11] Print works without error', async ({ page }) => {
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        const popup = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
        await page.getByRole('button', { name: 'Print' }).click();
        await popup;
        expect(errors).toEqual([]);
    });
});
