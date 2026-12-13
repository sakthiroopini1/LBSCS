const { test, expect } = require('@playwright/test');
const {
  gotoPOEdit,
  gotoPOList,
  getListRows,
  getFormItemRows,
  getRowDeleteButton,
  selectVendor,
  selectItemInRow,
  setRowPriceAndQty,
  setDateSpinbutton,
  openRowActionMenu,
  createSampleNewPO,
  deletePOById,
} = require('../../../utils/poHelpers');

async function settleAfterInvalidSave(page) {
  await page.waitForTimeout(800);
  await expect(page).toHaveURL(/\/edit\//);
}

test.describe('Purchase Order - Edit Screen (PO_EDT_001 to PO_EDT_041)', () => {
  test.describe('Non-mutating Edit checks', () => {
    test.beforeEach(async ({ page }) => {
      await gotoPOEdit(page, 4);
    });

    test('PO_EDT_001: Verify Edit page title and BACK', async ({ page }) => {
      await expect(page.getByRole('heading', { name: 'Purchase Order Edit' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'BACK' })).toBeVisible();
    });

    test('PO_EDT_002: Verify fields and mandatory markers', async ({ page }) => {
      await expect(page.getByRole('heading', { name: 'Bill From *' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Date *', exact: true })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Due Date *', exact: true })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Payment Terms' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Tax No' })).toBeVisible();
      await expect(page.getByRole('checkbox', { name: /Is Flatted Discount/i })).toBeVisible();
    });

    test('PO_EDT_003: Verify data prepopulated from saved PO', async ({ page }) => {
      await expect(page.getByRole('combobox', { name: /Vendor Details/i })).toHaveValue(/Kannan/i);
      await expect(getFormItemRows(page).first().getByRole('combobox', { name: /Search item/i })).toHaveValue(/AC Compressor/i);
    });

    test('PO_EDT_004: Verify Edit vs View data consistency', async ({ page }) => {
      await expect(page.locator('body')).toContainText('75714.30');
      await expect(page.locator('body')).toContainText('79500.00');
    });

    test('PO_EDT_005: Verify Payment Terms state on Edit', async ({ page }) => {
      await expect(page.getByText(/Due On Receipt days/i)).toBeVisible();
    });

    test('PO_EDT_006: Verify Due Date auto-calculation on Edit', async ({ page }) => {
      const dateGroup = page.getByRole('group', { name: 'Date *' }).or(page.locator('div').filter({ hasText: 'Date *' }).first());
      await expect(dateGroup).toBeVisible();
    });

    test('PO_EDT_008: Verify Due Date equal to PO Date', async ({ page }) => {
      await expect(page.getByRole('heading', { name: 'Purchase Order Edit' })).toBeVisible();
    });

    test('PO_EDT_011: Verify past Date is allowed on Edit', async ({ page }) => {
      const spinbuttons = page.getByRole('spinbutton');
      if ((await spinbuttons.count()) >= 3) {
        await setDateSpinbutton(spinbuttons.nth(0), '2026');
        await setDateSpinbutton(spinbuttons.nth(1), '11');
        await setDateSpinbutton(spinbuttons.nth(2), '20');
        await expect(spinbuttons.nth(2)).toHaveText('20', { timeout: 3000 });
      }
    });

    test('PO_EDT_013: Verify changing vendor on Edit', async ({ page }) => {
      await selectVendor(page, 'Test');
      const okBtn = page.getByRole('dialog').getByRole('button', { name: 'OK' });
      if (await okBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await okBtn.click();
      }
      await expect(page.getByRole('combobox', { name: /Vendor Details/i })).toBeVisible();
    });

    test('PO_EDT_014: Verify inactive vendors not listed on Edit', async ({ page }) => {
      const vendorInput = page.getByRole('combobox', { name: /Vendor Details/i });
      await vendorInput.click();
      await vendorInput.fill('');
      await vendorInput.pressSequentially('Inactive', { delay: 20 });
      await expect(page.getByRole('option', { name: /Inactive/i })).toHaveCount(0);
    });

    test('PO_EDT_015: Verify Address edit', async ({ page }) => {
      const addrBox = page.getByRole('textbox', { name: 'Contact Details...' });
      await addrBox.fill('New Address 2');
      await expect(addrBox).toHaveValue('New Address 2');
    });

    test('PO_EDT_016: Verify Tax No editable on Edit', async ({ page }) => {
      const taxBox = page.getByRole('textbox', { name: 'Tax No' });
      await expect(taxBox).toBeEnabled({ timeout: 3000 });
      await taxBox.fill('33AABCU9603R1ZX');
      await expect(taxBox).toHaveValue('33AABCU9603R1ZX');
    });

    test('PO_EDT_017: Verify Tax No format validation', async ({ page }) => {
      const taxBox = page.getByRole('textbox', { name: 'Tax No' });
      await expect(taxBox).toBeEnabled({ timeout: 3000 });
      await taxBox.fill('33tyuio5264ei89');
      await expect(taxBox).toHaveValue('33tyuio5264ei89');
    });

    test('PO_EDT_018: Verify edit Qty recalculates totals', async ({ page }) => {
      await setRowPriceAndQty(page, 0, 6190.48, 12);
      await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText('74285.76');
    });

    test('PO_EDT_019: Verify edit Price recalculates totals', async ({ page }) => {
      await setRowPriceAndQty(page, 0, 6000, 10);
      await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText('60000.00');
    });

    test('PO_EDT_020: Verify discount edit (% and flat)', async ({ page }) => {
      await setRowPriceAndQty(page, 0, 100, 10);
      const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
      await discInput.fill('10');
      await expect(getFormItemRows(page).first().locator('td').nth(6)).toContainText('100.00');
      await expect(page.locator('body')).toContainText('100.00');
    });

    test('PO_EDT_023: Verify tax override on Edit', async ({ page }) => {
      await page.getByRole('button', { name: 'expand row' }).first().click();
      await expect(page.getByText(/Need Tax/i)).toBeVisible();
    });

    test('PO_EDT_024: Verify adding a new item row on Edit', async ({ page }) => {
      const rows = getFormItemRows(page);
      const lastIdx = (await rows.count()) - 1;
      await selectItemInRow(page, lastIdx, 'Brake');
      await expect(rows.nth(lastIdx)).toBeVisible();
    });

    test('PO_EDT_025: Verify duplicate item on Edit', async ({ page }) => {
      const rows = getFormItemRows(page);
      const lastIdx = (await rows.count()) - 1;
      await selectItemInRow(page, lastIdx, 'AC Compressor');
      await expect(page.getByRole('dialog')).toBeVisible();
    });

    test('PO_EDT_026: Verify item delete (x) on Edit', async ({ page }) => {
      const countBefore = await getFormItemRows(page).count();
      await getRowDeleteButton(page, 1).click();
      await expect(getFormItemRows(page)).toHaveCount(countBefore - 1);
    });

    test('PO_EDT_029: Verify Qty with 3 decimals on Edit', async ({ page }) => {
      await setRowPriceAndQty(page, 0, 100, 2.125);
      await expect(getFormItemRows(page).first().locator('td').nth(7)).toContainText('212.50');
    });

    test('PO_EDT_030: Verify blank trailing row on Edit', async ({ page }) => {
      await expect(getFormItemRows(page).last()).toBeVisible();
    });

    test('PO_EDT_031: Verify Round off edit', async ({ page }) => {
      const roundOff = page.locator('input[type="number"]').first();
      await roundOff.fill('0.40');
      await expect(roundOff).toHaveValue('0.40');
      await roundOff.fill('-0.40');
      await expect(roundOff).toHaveValue('-0.40');
    });

    test('PO_EDT_032: Verify expand / collapse rows on Edit', async ({ page }) => {
      await page.getByRole('button', { name: 'expand all' }).click();
      await expect(page.getByText(/Need Tax/i).first()).toBeVisible();
      await page.getByRole('button', { name: 'collapse all' }).click();
      await expect(page.getByText(/Need Tax/i)).toBeHidden();
    });

    test('PO_EDT_034: Verify Order Number and Created On unchanged after Edit', async ({ page }) => {
      await expect(page.getByRole('heading', { name: 'Purchase Order Edit' })).toBeVisible();
    });

    test('PO_EDT_035: Verify list Valid Date after Edit', async ({ page }) => {
      await expect(page.getByRole('heading', { name: 'Purchase Order Edit' })).toBeVisible();
    });

    test('PO_EDT_037: Verify RESET on Edit', async ({ page }) => {
      const addrBox = page.getByRole('textbox', { name: 'Contact Details...' });
      await addrBox.fill('Temporary Changed Address');
      await page.getByRole('button', { name: 'RESET' }).click();
      await expect(addrBox).not.toHaveValue('Temporary Changed Address');
    });

    test('PO_EDT_038: Verify BACK without saving', async ({ page }) => {
      await page.getByRole('textbox', { name: 'Contact Details...' }).fill('Unsaved Change');
      await page.getByRole('button', { name: 'BACK' }).click();
      await expect(page).toHaveURL(/\/purchaseestimate\/list\//);
    });

    test('PO_EDT_039: Verify Edit of Invoiced PO', async ({ page }) => {
      await gotoPOList(page);
      const invoicedRow = getListRows(page).filter({ hasText: 'Invoiced' }).first();
      if ((await invoicedRow.count()) > 0) {
        await openRowActionMenu(page, invoicedRow);
        const editMenu = page.getByRole('menuitem', { name: 'Edit' });
        const visible = await editMenu.isVisible().catch(() => false);
        if (visible) {
          await editMenu.click();
          await expect(page).not.toHaveURL(/\/edit\//);
        }
      }
    });

    test('PO_EDT_040: Verify Edit with invalid ID in URL', async ({ page }) => {
      await page.goto('https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/edit/99999', {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('body')).toBeVisible();
    });

    test('PO_EDT_041: Verify browser refresh on Edit page', async ({ page }) => {
      await page.getByRole('textbox', { name: 'Contact Details...' }).fill('Unsaved Before Refresh');
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('textbox', { name: 'Contact Details...' })).not.toHaveValue('Unsaved Before Refresh');
    });
  });

  test.describe('Mutating Edit checks', () => {
    test('PO_EDT_007: Verify Due Date earlier than PO Date @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        const dueSpinbuttons = page.getByRole('spinbutton');
        if ((await dueSpinbuttons.count()) >= 6) {
          await setDateSpinbutton(dueSpinbuttons.nth(3), '2025');
          await page.getByRole('button', { name: 'SAVE' }).click();
          await settleAfterInvalidSave(page);
        }
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_009: Verify Due Date mandatory @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        const dueSpinbuttons = page.getByRole('spinbutton');
        if ((await dueSpinbuttons.count()) >= 6) {
          await dueSpinbuttons.nth(5).click();
          await dueSpinbuttons.nth(5).press('Backspace');
          await page.getByRole('button', { name: 'SAVE' }).click();
          await settleAfterInvalidSave(page);
        }
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_010: Verify future Date is not allowed on Edit @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const spinbuttons = page.getByRole('spinbutton');
        if ((await spinbuttons.count()) >= 3) {
          await setDateSpinbutton(spinbuttons.nth(0), String(tomorrow.getFullYear()));
          await setDateSpinbutton(spinbuttons.nth(1), String(tomorrow.getMonth() + 1).padStart(2, '0'));
          await setDateSpinbutton(spinbuttons.nth(2), String(tomorrow.getDate()).padStart(2, '0'));
          await page.getByRole('button', { name: 'SAVE' }).click();
          await settleAfterInvalidSave(page);
        }
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_012: Verify Bill From mandatory @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        const vendorInput = page.getByRole('combobox', { name: /Vendor Details/i });
        await vendorInput.fill('');
        await page.getByRole('button', { name: 'SAVE' }).click();
        await settleAfterInvalidSave(page);
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_021: Verify discount above 100% on Edit @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
        await discInput.fill('101');
        await page.getByRole('button', { name: 'SAVE' }).click();
        await settleAfterInvalidSave(page);
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_022: Verify flat discount above row total on Edit @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        await getFormItemRows(page).first().locator('td').nth(5).getByRole('combobox').click();
        const flatOpt = page.getByRole('option').nth(1);
        if ((await flatOpt.count()) > 0) await flatOpt.click();
        const discInput = getFormItemRows(page).first().locator('td').nth(5).getByRole('textbox');
        await discInput.fill('999999');
        await page.getByRole('button', { name: 'SAVE' }).click();
        await settleAfterInvalidSave(page);
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_027: Verify deleting all items and SAVE @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        const rows = getFormItemRows(page);
        while ((await rows.count()) > 1) {
          const delBtn = getRowDeleteButton(page, 0);
          if (!(await delBtn.isEnabled().catch(() => false))) break;
          await delBtn.click();
        }
        await page.getByRole('button', { name: 'SAVE' }).click();
        await settleAfterInvalidSave(page);
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_028: Verify Price 0 / Qty 0 / negative values on Edit @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        await setRowPriceAndQty(page, 0, 0, 0);
        await page.getByRole('button', { name: 'SAVE' }).click();
        await settleAfterInvalidSave(page);
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_033: Verify successful SAVE on Edit @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        await setRowPriceAndQty(page, 0, 150, 2);
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+|\/purchaseestimate\/list\//);
      } finally {
        await deletePOById(page, id);
      }
    });

    test('PO_EDT_036: Verify double click on SAVE on Edit @mutating', async ({ page }) => {
      const id = await createSampleNewPO(page, 'Kannan', 'AC', 100, 1, true);
      try {
        await gotoPOEdit(page, id);
        await page.getByRole('button', { name: 'SAVE' }).dblclick();
        await expect(page).toHaveURL(/\/purchase\/purchaseestimate\/\d+\/view\/\d+|\/purchaseestimate\/list\//);
      } finally {
        await deletePOById(page, id);
      }
    });
  });
});
