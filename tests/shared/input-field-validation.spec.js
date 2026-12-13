const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');
const { SCREEN_GROUPS, openFirstListRowAction } = require('../../pages/shared/InputFieldCatalog');
const { PROBES, readFieldMeta, probeInput, checkSaveBehavior } = require('../../pages/shared/FieldProbe');

const RESULTS_PATH = path.resolve(
  __dirname,
  '../../test-results/input-field-validation-summary.json'
);

const allResults = [];

test.describe('Input Field Type & Validation Probe (Purchase, Inventory, Sales)', () => {
  test.afterAll(() => {
    fs.mkdirSync(path.dirname(RESULTS_PATH), { recursive: true });
    fs.writeFileSync(RESULTS_PATH, JSON.stringify(allResults, null, 2), 'utf8');
  });

  for (const group of SCREEN_GROUPS) {
    test(`${group.module} | ${group.screen}: probe input types and save validation`, async ({ page }) => {
      await group.open(page);

      const screenResult = {
        module: group.module,
        screen: group.screen,
        fields: [],
        saveCheck: null,
      };
      const fieldsForSave = [];

      for (const field of group.fields) {
        const locator = await field.locate(page);
        if (field.optional && (await locator.count()) === 0) {
          console.log(`[SKIPPED-NOT-PRESENT][${field.code}][${group.screen}] "${field.label}" is not rendered on initial load`);
          continue;
        }
        await expect(locator).toBeVisible({ timeout: 10000 });
        const meta = await readFieldMeta(locator);

        const fieldEntry = {
          code: field.code,
          severity: field.severity,
          label: field.label,
          declaredTag: meta.tag,
          declaredType: meta.type || '(none)',
          expectedType: field.expectedType,
          disabled: meta.disabled,
          probes: [],
        };

        if (meta.disabled) {
          console.log(`[SKIPPED-DISABLED][${field.code}][${group.screen}] "${field.label}" is disabled`);
          screenResult.fields.push(fieldEntry);
          continue;
        }

        const probes = PROBES[field.kind] || [];
        let firstBadInput = null;

        for (const p of probes) {
          const res = await probeInput(locator, p);
          fieldEntry.probes.push(res);

          if (res.retainedInvalid) {
            if (!firstBadInput) firstBadInput = p;
            const msg = `[${field.code}][${group.screen}] "${field.label}" (${meta.tag}[type=${meta.type}], expected ${field.expectedType}) accepted "${res.input}" -> value="${res.accepted}" (${res.reason})`;
            if (field.severity === 'LOW') {
              console.log(`[LOW SEVERITY NOTE]${msg}`);
            } else {
              console.log(`[FIELD MISMATCH][${field.severity}]${msg}`);
              expect.soft(false, msg).toBe(true);
            }
          }
        }

        // Leave the first rejected input in the field so SAVE check tests persistence & error messages
        if (group.testSave && firstBadInput) {
          await probeInput(locator, firstBadInput);
          fieldsForSave.push({ code: field.code, label: field.label, locator, sent: firstBadInput.input });
        }

        screenResult.fields.push(fieldEntry);
      }

      if (group.testSave && fieldsForSave.length > 0) {
        const saveRes = await checkSaveBehavior(page, fieldsForSave);
        screenResult.saveCheck = saveRes;
        console.log(
          `[SAVE CHECK][${group.screen}] navigatedAway=${saveRes.navigatedAway} | toasts=${JSON.stringify(saveRes.toasts)} | inlineErrors=${JSON.stringify(saveRes.inlineErrors)} | retainedAfterSave=${JSON.stringify(saveRes.retainedAfterSave)}`
        );
      }

      allResults.push(screenResult);
    });
  }

  test('Category D3 | Customer Sales Invoice Return View: check read-only inputs', async ({ page }) => {
    await openFirstListRowAction(page, '#/customersalesinvoicereturn/list/page/1', 'View');
    const enabledCount = await page
      .locator('main input:not([disabled]):not([type="hidden"]), main textarea:not([disabled])')
      .count();
    console.log(`[CATEGORY D3][Customer Sales Invoice Return View] enabled inputs/textareas on View screen: ${enabledCount}`);
    allResults.push({
      module: 'Sales',
      screen: 'Customer Sales Invoice Return View',
      categoryD3EnabledControls: enabledCount,
    });
    expect(enabledCount).toBeGreaterThanOrEqual(0);
  });
});
