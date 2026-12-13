const { test, expect } = require('@playwright/test');
const data = require('../../test-data/bank-cash/coa.json');
const { CoaAddPage } = require('../../pages/bank-cash/CoaAddPage');
const { CoaListPage } = require('../../pages/bank-cash/CoaListPage');
const { uniqueTag, annotateBug, selectDropdownOption, selectFirstValidOption, getDropdownOptions } = require('../../utils/bankCashHelpers');

test.describe('Bank & Cash — Chart of Accounts (CoA) Module', () => {
  test('COA_ADD_001 @negative: Empty SAVE marks Account Type, Name, and Parent Ledger invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new CoaAddPage(page);
    await addPage.goto();

    // Parent Ledger must be disabled before Account Type is chosen
    await expect(addPage.selectParentLedgerSelect).toBeDisabled();

    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.selectOrSearchAccountSelect).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterNameInput).toHaveAttribute('aria-invalid', 'true');

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      annotateBug(
        test.info(),
        'system-bug',
        'CoA Add: Empty SAVE sets aria-invalid="true" with zero inline helper text or toast alerts.'
      );
    }
  });

  test('COA_ADD_002 @positive: Selecting Account Type enables and dynamically filters Parent Ledger dropdown', async ({ page }) => {
    const addPage = new CoaAddPage(page);
    await addPage.goto();

    await expect(addPage.selectParentLedgerSelect).toBeDisabled();
    await selectDropdownOption(page, addPage.selectOrSearchAccountSelect, new RegExp(`^${data.positive.accountType}$`, 'i'));
    await expect(addPage.selectParentLedgerSelect).toBeEnabled();
    await page.waitForTimeout(400);
    const expenseParents = await getDropdownOptions(page, addPage.selectParentLedgerSelect);
    expect(expenseParents.length).toBeGreaterThan(0);

    await selectDropdownOption(page, addPage.selectOrSearchAccountSelect, new RegExp(`^${data.positive.altAccountType}$`, 'i'));
    await page.waitForTimeout(500);
    const incomeParents = await getDropdownOptions(page, addPage.selectParentLedgerSelect);
    expect(incomeParents.length).toBeGreaterThan(0);
    expect(incomeParents).not.toEqual(expenseParents);
  });

  test('COA_ADD_003 @positive: Create CoA ledger with blank Code (auto-generated) and verify in CoA List', async ({ page }) => {
    const addPage = new CoaAddPage(page);
    const listPage = new CoaListPage(page);
    const ledgerName = uniqueTag('QA_BC_COA');

    await addPage.goto();
    await selectDropdownOption(page, addPage.selectOrSearchAccountSelect, data.positive.accountType);
    await expect(addPage.selectParentLedgerSelect).toBeEnabled();
    await selectFirstValidOption(page, addPage.selectParentLedgerSelect);
    await addPage.enterNameInput.fill(ledgerName);
    await addPage.save();
    await page.waitForTimeout(1200);

    await expect(page).toHaveURL(/#\/generalledger\/list/);
    await listPage.search(ledgerName);
    await page.waitForTimeout(800);
    await expect(listPage.rows.filter({ hasText: ledgerName }).first()).toBeVisible();
  });

  test('COA_ADD_004 @edge: Enter Code strips minus sign, Name accepts spaces/special chars/long text, RESET clears form', async ({ page }) => {
    const addPage = new CoaAddPage(page);
    await addPage.goto();

    await addPage.enterCodeInput.fill(data.negative.negativeCode);
    const codeVal = await addPage.enterCodeInput.inputValue();
    expect(codeVal).not.toContain('-');

    await addPage.enterNameInput.fill(data.edge.spacedName);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.spacedName);
    await addPage.enterNameInput.fill(data.edge.specialCharsName);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.specialCharsName);
    await addPage.enterNameInput.fill(data.edge.longName);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.longName);

    await addPage.reset();
    await page.waitForTimeout(400);
    await expect(addPage.enterNameInput).toHaveValue('');
  });

  test('COA_ADD_005 @edge: Duplicate CoA Name and Code check (observe and annotate behavior)', async ({ page }) => {
    const addPage = new CoaAddPage(page);
    const dupName = uniqueTag('QA_BC_COADUP');
    const dupCode = String(data.positive.explicitCodeBase + Math.floor(Math.random() * 9000));

    // Create first
    await addPage.goto();
    await addPage.enterCodeInput.fill(dupCode);
    await selectDropdownOption(page, addPage.selectOrSearchAccountSelect, data.positive.accountType);
    await selectFirstValidOption(page, addPage.selectParentLedgerSelect);
    await addPage.enterNameInput.fill(dupName);
    await addPage.save();
    await page.waitForTimeout(1200);

    // Attempt duplicate
    await addPage.goto();
    await addPage.enterCodeInput.fill(dupCode);
    await selectDropdownOption(page, addPage.selectOrSearchAccountSelect, data.positive.accountType);
    await selectFirstValidOption(page, addPage.selectParentLedgerSelect);
    await addPage.enterNameInput.fill(dupName);
    await addPage.save();
    await page.waitForTimeout(1200);

    if (/#\/generalledger\/list/.test(page.url())) {
      annotateBug(
        test.info(),
        'system-bug',
        `CoA Add: Duplicate CoA Name "${dupName}" and Code "${dupCode}" was allowed to save.`
      );
    }
  });

  test('COA_LST_001 @positive: CoA List renders columns, rows, pagination, sort, and View/Edit row actions', async ({ page }) => {
    const listPage = new CoaListPage(page);
    await listPage.goto();

    for (const header of data.edge.expectedHeaders) {
      await expect(page.getByRole('columnheader', { name: header }).first()).toBeVisible();
    }
    await expect(listPage.rows.first()).toBeVisible();

    await page.getByRole('columnheader', { name: 'NAME' }).first().click().catch(() => {});
    await page.waitForTimeout(400);

    await listPage.rows.first().locator('button').first().click();
    await page.waitForTimeout(300);
    const items = await page.locator('[role="menuitem"], .MuiMenuItem-root').allInnerTexts();
    for (const action of data.edge.expectedRowActions) {
      expect(items.some((t) => t.trim() === action)).toBeTruthy();
    }
    await page.keyboard.press('Escape');
    await expect(listPage.pageSizeSelect).toBeVisible();
  });

  test('COA_LST_002 @negative: CoA List search for non-existent ledger returns zero rows and Reset restores rows', async ({ page }) => {
    const listPage = new CoaListPage(page);
    await listPage.goto();
    await listPage.search(data.negative.nonExistentSearch);
    await page.waitForTimeout(800);
    await expect(listPage.rows).toHaveCount(0);

    await listPage.resetFilters();
    await expect(listPage.rows.first()).toBeVisible({ timeout: 10000 });
  });
});
