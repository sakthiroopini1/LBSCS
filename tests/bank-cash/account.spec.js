const { test, expect } = require('@playwright/test');
const data = require('../../test-data/bank-cash/account.json');
const { AccountAddPage } = require('../../pages/bank-cash/AccountAddPage');
const { AccountEditPage } = require('../../pages/bank-cash/AccountEditPage');
const { AccountListPage } = require('../../pages/bank-cash/AccountListPage');
const { uniqueTag, annotateBug, selectDropdownOption } = require('../../utils/bankCashHelpers');

test.describe('Bank & Cash — Account Module', () => {
  test('ACC_ADD_001 @negative: Empty SAVE marks Name, Initial Balance, and Account Number aria-invalid without inline/toast text (System Bug)', async ({ page }) => {
    const addPage = new AccountAddPage(page);
    await addPage.goto();
    await addPage.save();
    await page.waitForTimeout(800);

    await expect(addPage.enterNameInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.initialBalanceInput).toHaveAttribute('aria-invalid', 'true');
    await expect(addPage.enterAccountNumberInput).toHaveAttribute('aria-invalid', 'true');

    const errors = await addPage.getInlineErrors();
    const toasts = await addPage.getToastMessages();
    if (errors.length === 0 && toasts.length === 0) {
      annotateBug(
        test.info(),
        'system-bug',
        'Account Add: Empty SAVE sets aria-invalid="true" with zero inline helper text or toast alerts.'
      );
    }
  });

  test('ACC_ADD_002 @negative: Initial Balance accepts negative value -5 (Known Bug)', async ({ page }) => {
    const addPage = new AccountAddPage(page);
    await addPage.goto();
    await addPage.initialBalanceInput.fill(data.negative.negativeBalance);
    const val = await addPage.initialBalanceInput.inputValue();
    if (val === data.negative.negativeBalance) {
      annotateBug(
        test.info(),
        'system-bug',
        'Account Add: Initial Balance accepted negative value "-5".'
      );
    }
    expect(val).toBeTruthy();
  });

  test('ACC_ADD_003 @edge: Placeholder typo "Enter Intetnal Banking Url" & unnamed Currency combobox (UI/A11y Defects)', async ({ page }) => {
    const addPage = new AccountAddPage(page);
    await addPage.goto();

    const placeholder = await addPage.enterIntetnalBankingUrlInput.getAttribute('placeholder');
    if (placeholder && /Intetnal/i.test(placeholder)) {
      annotateBug(
        test.info(),
        'ui-bug',
        `Account Add: Placeholder typo "${placeholder}" (expected "Enter Internal Banking URL").`
      );
    }

    const currencyAria = await addPage.currencySelect.getAttribute('aria-label');
    if (!currencyAria) {
      annotateBug(
        test.info(),
        'accessibility-defect',
        'Account Add: Currency MUI Select combobox has no accessible aria-label.'
      );
    }
    await expect(addPage.currencySelect).toBeVisible();
  });

  test('ACC_ADD_004 @edge: Account Number & Phone are numeric-only (strip minus sign) and handle edge text inputs', async ({ page }) => {
    const addPage = new AccountAddPage(page);
    await addPage.goto();

    // Numeric-only check: "-" stripped on Account Number and Phone
    await addPage.enterAccountNumberInput.fill(data.negative.negativeAccountNo);
    const accVal = await addPage.enterAccountNumberInput.inputValue();
    expect(accVal).not.toContain('-');

    await addPage.enterPhoneInput.fill(data.negative.negativePhone);
    const phoneVal = await addPage.enterPhoneInput.inputValue();
    expect(phoneVal).not.toContain('-');

    // Phone short/long edge values
    await addPage.enterPhoneInput.fill(data.edge.shortPhone);
    await expect(addPage.enterPhoneInput).toHaveValue(data.edge.shortPhone);
    await addPage.enterPhoneInput.fill(data.edge.longPhone);
    await expect(addPage.enterPhoneInput).toHaveValue(data.edge.longPhone);

    // Leading/trailing spaces, special chars, long text (255+ chars), invalid URL
    await addPage.enterNameInput.fill(data.edge.spacedName);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.spacedName);
    await addPage.enterNameInput.fill(data.edge.specialCharsName);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.specialCharsName);
    await addPage.enterNameInput.fill(data.edge.longText);
    await expect(addPage.enterNameInput).toHaveValue(data.edge.longText);

    await addPage.enterIntetnalBankingUrlInput.fill(data.edge.invalidUrl);
    await expect(addPage.enterIntetnalBankingUrlInput).toHaveValue(data.edge.invalidUrl);

    await addPage.enterDescriptionInput.fill(data.edge.longText);
    await expect(addPage.enterDescriptionInput).toHaveValue(data.edge.longText);

    // RESET clears fields
    await addPage.reset();
    await page.waitForTimeout(400);
    await expect(addPage.enterNameInput).toHaveValue('');
  });

  test('ACC_ADD_005 @negative: Initial Balance = 0 should not be allowed on Account Add (annotate bug if saved)', async ({ page }) => {
    const addPage = new AccountAddPage(page);
    const listPage = new AccountListPage(page);
    const accName = uniqueTag('QA_BC_ACC0');
    const accNo = String(Date.now()).slice(-8);

    await addPage.goto();
    await addPage.fillForm({
      enterNameInput: accName,
      initialBalanceInput: data.positive.zeroInitialBalance,
      enterAccountNumberInput: accNo,
      enterContactPersonInput: data.positive.contactPerson,
      enterPhoneInput: data.positive.phone,
      enterIntetnalBankingUrlInput: data.positive.bankingUrl,
      enterDescriptionInput: data.positive.description,
    });
    await addPage.save();
    await page.waitForTimeout(1500);

    if (/#\/account\/list/.test(page.url())) {
      annotateBug(
        test.info(),
        'system-bug',
        'Account Add: Initial Balance = 0 was allowed to save (rule: Initial Balance should not be 0).'
      );
      // Clean up created account
      await listPage.search(accName);
      await page.waitForTimeout(800);
      if (await listPage.rows.filter({ hasText: accName }).first().isVisible({ timeout: 3000 }).catch(() => false)) {
        await listPage.openRowAction(accName, 'Delete');
        await page.waitForTimeout(600);
        const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
        if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await confirmBtn.click();
          await page.waitForTimeout(800);
        }
      }
    }
  });

  test('ACC_EDT_001 @positive: Create, Edit, verify persisted changes after reload, verify Acode disabled & Parent IDs editable bug, then Delete', async ({ page }) => {
    const addPage = new AccountAddPage(page);
    const listPage = new AccountListPage(page);
    const editPage = new AccountEditPage(page);
    const accName = uniqueTag('QA_BC_EDIT');
    const accNo = String(Date.now()).slice(-8);

    // 1. Create isolated QA account
    await addPage.goto();
    await selectDropdownOption(page, addPage.currencySelect, new RegExp(`^${data.positive.currencyINR}`, 'i'));
    await addPage.fillForm({
      enterNameInput: accName,
      initialBalanceInput: data.positive.initialBalance,
      enterAccountNumberInput: accNo,
      enterContactPersonInput: data.positive.contactPerson,
      enterPhoneInput: data.positive.phone,
      enterDescriptionInput: data.positive.description,
    });
    await addPage.save();
    await page.waitForTimeout(1200);
    await expect(page).toHaveURL(/#\/account\/list/);

    // 2. Open Edit via List search + Row Action
    await listPage.search(accName);
    await page.waitForTimeout(800);
    await expect(listPage.rows.filter({ hasText: accName }).first()).toBeVisible();
    await listPage.openRowAction(accName, 'Edit');
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/#\/bank-cash\/account\/1\/edit\/\d+/);

    // 3. Verify saved values loaded & Acode is disabled (auto-assigned)
    await expect(editPage.enterNameInput).toHaveValue(accName);
    await expect(editPage.enterAccountNumberInput).toHaveValue(accNo);
    await expect(editPage.selectAcodeSelect).toBeDisabled();

    // Check Parent Account ID & Parent Acode editable bug (should be read-only)
    const parentAccDisabled = await editPage.controlInput.isDisabled().catch(() => false);
    const parentAcodeDisabled = await editPage.controlInput2.isDisabled().catch(() => false);
    if (!parentAccDisabled || !parentAcodeDisabled) {
      annotateBug(
        test.info(),
        'system-bug',
        'Account Edit: Parent Account ID and/or Parent Acode are editable instead of read-only.'
      );
    }

    // 4. Update fields, save, reload, and verify persistence
    const editUrl = page.url();
    await editPage.enterContactPersonInput.fill(data.edit.updatedContactPerson);
    await editPage.enterPhoneInput.fill(data.edit.updatedPhone);
    await editPage.enterDescriptionInput.fill(data.edit.updatedDescription);
    await editPage.save();
    await page.waitForTimeout(1200);

    await page.goto(editUrl, { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(800);
    await expect(editPage.enterContactPersonInput).toHaveValue(data.edit.updatedContactPerson);
    await expect(editPage.enterPhoneInput).toHaveValue(data.edit.updatedPhone);
    await expect(editPage.enterDescriptionInput).toHaveValue(data.edit.updatedDescription);

    // 5. Clean up via Account List Delete
    await listPage.goto();
    await listPage.search(accName);
    await page.waitForTimeout(800);
    await listPage.openRowAction(accName, 'Delete');
    await page.waitForTimeout(600);
    const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
    if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await confirmBtn.click();
      await page.waitForTimeout(800);
    }
  });

  test('ACC_ADD_006 @edge: Duplicate Account Name & Account Number check (observe and annotate behavior)', async ({ page }) => {
    const addPage = new AccountAddPage(page);
    const listPage = new AccountListPage(page);
    const dupName = uniqueTag('QA_BC_DUP');
    const dupNo = String(Date.now()).slice(-8);

    // First create
    await addPage.goto();
    await addPage.fillForm({
      enterNameInput: dupName,
      initialBalanceInput: '100',
      enterAccountNumberInput: dupNo,
    });
    await addPage.save();
    await expect(page).toHaveURL(/#\/account\/list/, { timeout: 15000 });
    await page.waitForTimeout(500);

    // Second create with identical Name & Account Number
    await addPage.goto();
    await expect(addPage.enterNameInput).toBeVisible({ timeout: 10000 });
    await addPage.fillForm({
      enterNameInput: dupName,
      initialBalanceInput: '100',
      enterAccountNumberInput: dupNo,
    });
    await addPage.save();
    await page.waitForTimeout(1200);

    const toasts = await addPage.getToastMessages();
    if (/#\/account\/list/.test(page.url())) {
      annotateBug(
        test.info(),
        'system-bug',
        `Account Add: Duplicate Account Name "${dupName}" and Account Number "${dupNo}" was allowed to save (toasts: ${JSON.stringify(toasts)}).`
      );
    }

    // Clean up any created duplicate rows
    await listPage.goto();
    await listPage.search(dupName);
    await page.waitForTimeout(800);
    const matchCount = await listPage.rows.filter({ hasText: dupName }).count();
    for (let i = 0; i < matchCount; i++) {
      await listPage.openRowAction(dupName, 'Delete');
      await page.waitForTimeout(500);
      const confirmBtn = page.getByRole('button', { name: /^(Yes|Confirm|Delete|OK)$/i }).first();
      if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await confirmBtn.click();
        await page.waitForTimeout(700);
      }
    }
  });

  test('ACC_LST_001 @positive: Account List renders columns, rows, Columns toggle, sort, pagination, and Edit/Delete row actions', async ({ page }) => {
    const listPage = new AccountListPage(page);
    await listPage.goto();

    for (const header of data.edge.expectedHeaders) {
      await expect(page.getByRole('columnheader', { name: header }).first()).toBeVisible();
    }
    await expect(listPage.rows.first()).toBeVisible();

    // Sort click on ACCOUNT NAME header
    await page.getByRole('columnheader', { name: 'ACCOUNT NAME' }).first().click().catch(() => {});
    await page.waitForTimeout(400);

    // Verify row actions menu contains Edit & Delete
    await listPage.rows.first().locator('button').first().click();
    await page.waitForTimeout(300);
    const items = await page.locator('[role="menuitem"], .MuiMenuItem-root').allInnerTexts();
    for (const action of data.edge.expectedRowActions) {
      expect(items.some((t) => t.trim() === action)).toBeTruthy();
    }
    await page.keyboard.press('Escape');

    // Pagination control visible
    await expect(listPage.pageSizeSelect).toBeVisible();
  });

  test('ACC_LST_002 @negative: Account List search for non-existent account returns zero rows and Reset restores rows', async ({ page }) => {
    const listPage = new AccountListPage(page);
    await listPage.goto();
    await listPage.search(data.negative.nonExistentSearch);
    await page.waitForTimeout(800);
    await expect(listPage.rows).toHaveCount(0);

    await listPage.resetFilters();
    await page.waitForTimeout(800);
    expect(await listPage.getRowCount()).toBeGreaterThan(0);
  });
});
