import { test, expect } from '@playwright/test';
import { SUBMENUS, login, expandInventory, openScreen, } from '../../utils/inventoryHelpers';
test.describe('Inventory Menu', () => {
    test.beforeEach(async ({ page }) => {
        await login(page);
    });
    test('[INV-NAV-01] Inventory menu shows all six submenus', async ({ page }) => {
        await expandInventory(page);
        for (const link of SUBMENUS)
            await expect(page.getByRole('link', { name: link })).toBeVisible();
    });
    test('[INV-NAV-02] Every submenu opens its own screen', async ({ page }) => {
        for (const link of SUBMENUS)
            await openScreen(page, link);
    });
    test('[INV-NAV-03] "Switch to Old Version" is available on every Inventory screen', async ({ page }) => {
        for (const link of SUBMENUS) {
            await openScreen(page, link);
            const oldVersion = page.getByText('Switch to Old Version');
            if (!(await oldVersion.isVisible())) {
                await page.getByRole('button', { name: 'open drawer' }).click();
            }
            await expect(oldVersion).toBeVisible();
        }
    });
});
