const PROBES = {
  integer: [
    { input: 'abc', shouldReject: (v) => /[a-zA-Z]/.test(v), reason: 'letters' },
    { input: '!@#$%', shouldReject: (v) => /[!@#$%]/.test(v), reason: 'special chars' },
    { input: '12.5', shouldReject: (v) => /\./.test(v), reason: 'decimal point' },
    { input: '-5', shouldReject: (v) => /-/.test(v), reason: 'negative sign' },
    { input: '1e3', shouldReject: (v) => /e/i.test(v) || v === '1000', reason: 'scientific notation (1e3)' },
  ],
  decimal: [
    { input: 'abc', shouldReject: (v) => /[a-zA-Z]/.test(v), reason: 'letters' },
    { input: '!@#$%', shouldReject: (v) => /[!@#$%]/.test(v), reason: 'special chars' },
    { input: '-10', shouldReject: (v) => /-/.test(v), reason: 'negative sign' },
    { input: '1e3', shouldReject: (v) => /e/i.test(v) || v === '1000', reason: 'scientific notation (1e3)' },
    { input: '12.3.4', shouldReject: (v) => (v.match(/\./g) || []).length > 1, reason: 'multiple decimal points' },
  ],
  percent: [
    { input: '-5', shouldReject: (v) => /-/.test(v), reason: 'negative percentage' },
    { input: '150', shouldReject: (v) => Number(v) > 100, reason: 'percentage > 100' },
    { input: '1e2', shouldReject: (v) => /e/i.test(v) || v === '100', reason: 'scientific notation (1e2)' },
  ],
  email: [
    { input: 'not-an-email', shouldReject: (v) => v === 'not-an-email', reason: 'missing @ and domain' },
    { input: 'a b@c.com', shouldReject: (v) => /\s/.test(v), reason: 'whitespace in email' },
  ],
  phone: [
    { input: 'abcd', shouldReject: (v) => /[a-zA-Z]/.test(v), reason: 'letters' },
    { input: '+91-98@#', shouldReject: (v) => /[@#]/.test(v), reason: 'special chars' },
  ],
  gstin: [
    { input: '33ABCDE1234F1Z!', shouldReject: (v) => /[^a-zA-Z0-9]/.test(v), reason: 'special char (!)' },
    { input: 'short', shouldReject: (v) => v.length > 0 && v.length < 15, reason: '< 15 chars' },
  ],
  fssai: [
    { input: 'ABCDEFGHIJKLMN', shouldReject: (v) => /[a-zA-Z]/.test(v), reason: 'letters' },
    { input: '123@#', shouldReject: (v) => /[^0-9]/.test(v), reason: 'special chars' },
  ],
};

async function readFieldMeta(locator) {
  return locator.evaluate((el) => ({
    tag: el.tagName.toLowerCase(),
    type: el.getAttribute('type') || '',
    disabled: el.disabled,
  }));
}

async function probeInput(locator, probeDef) {
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  await locator.click({ force: true });
  await locator.press('Control+A');
  await locator.press('Delete');
  await locator.pressSequentially(probeDef.input);
  await locator.blur();
  const accepted = await locator.inputValue();
  const nativeInvalid = await locator.evaluate((el) => !el.checkValidity()).catch(() => false);
  return {
    input: probeDef.input,
    reason: probeDef.reason,
    accepted,
    retainedInvalid: probeDef.shouldReject(accepted),
    nativeInvalid,
  };
}

/**
 * Clicks SAVE after probing and captures any toast/alert or inline validation errors,
 * plus whether each probed field still retains its invalid value afterward.
 */
async function checkSaveBehavior(page, probedFields) {
  const saveBtn = page.getByRole('button', { name: 'SAVE', exact: true });
  if (!(await saveBtn.isVisible().catch(() => false))) {
    return { clicked: false, toasts: [], inlineErrors: [], retainedAfterSave: {} };
  }

  const beforeUrl = page.url();
  await saveBtn.scrollIntoViewIfNeeded().catch(() => {});
  await saveBtn.click();
  await page.waitForTimeout(1500);

  const afterUrl = page.url();
  const toasts = await page
    .locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root')
    .allInnerTexts()
    .then((arr) => arr.map((s) => s.trim()).filter(Boolean))
    .catch(() => []);

  const inlineErrors = await page
    .locator('p.MuiFormHelperText-root.Mui-error, .MuiFormHelperText-root.Mui-error')
    .allInnerTexts()
    .then((arr) => arr.map((s) => s.trim()).filter(Boolean))
    .catch(() => []);

  const retainedAfterSave = {};
  if (afterUrl === beforeUrl) {
    for (const pf of probedFields) {
      try {
        retainedAfterSave[pf.code] = await pf.locator.inputValue();
      } catch {
        retainedAfterSave[pf.code] = '<unavailable>';
      }
    }
  }

  return {
    clicked: true,
    navigatedAway: afterUrl !== beforeUrl,
    afterUrl,
    toasts: [...new Set(toasts)],
    inlineErrors: [...new Set(inlineErrors)],
    retainedAfterSave,
  };
}

module.exports = { PROBES, readFieldMeta, probeInput, checkSaveBehavior };
