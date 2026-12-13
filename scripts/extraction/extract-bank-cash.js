const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const { chromium } = require('@playwright/test');

const AUTH_FILE = path.resolve(__dirname, '../../.auth/user.json');
const JSON_DIR = path.resolve(__dirname, 'output/json/bank-cash');
const SCREENSHOT_DIR = path.resolve(__dirname, 'output/screenshots/bank-cash');
const STATUS_FILE = path.resolve(__dirname, 'output/run-status-bank-cash.txt');

const SCREENS = [
  // Account (3)
  {
    id: 'account-list',
    screenName: 'Account List',
    group: 'Account',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/account/list/page/1',
  },
  {
    id: 'account-add',
    screenName: 'Account Add',
    group: 'Account',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/bank-cash/account/1/add',
  },
  {
    id: 'account-edit',
    screenName: 'Account Edit',
    group: 'Account',
    type: 'edit',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/bank-cash/account/1/edit/19',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/account/list/page/1',
  },

  // Account Balance (1)
  {
    id: 'account-balance-list',
    screenName: 'Account Balance List',
    group: 'Account Balance',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/accountbalance/list/page/1',
  },

  // Expense (3)
  {
    id: 'expense-list',
    screenName: 'Expense List',
    group: 'Expense',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/transexpense/list/page/1',
  },
  {
    id: 'expense-add',
    screenName: 'Expense Add',
    group: 'Expense',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/transexpense/1/add',
  },
  {
    id: 'expense-view',
    screenName: 'Expense View',
    group: 'Expense',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/transexpense/1/view/451',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/transexpense/list/page/1',
  },

  // Journal (3)
  {
    id: 'journal-list',
    screenName: 'Journal List',
    group: 'Journal',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/transfer/list/page/1',
  },
  {
    id: 'journal-add',
    screenName: 'Journal Add',
    group: 'Journal',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/transfer/1/add',
  },
  {
    id: 'journal-view',
    screenName: 'Journal View',
    group: 'Journal',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/transfer/1/view/72',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/transfer/list/page/1',
  },

  // Internal Bank (3)
  {
    id: 'internal-bank-list',
    screenName: 'Internal Bank List',
    group: 'Internal Bank',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/bank_transfer/list/page/1',
  },
  {
    id: 'internal-bank-add',
    screenName: 'Internal Bank Add',
    group: 'Internal Bank',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/bank_transfer/1/add',
  },
  {
    id: 'internal-bank-view',
    screenName: 'Internal Bank View',
    group: 'Internal Bank',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/bank_transfer/1/view/68',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/bank_transfer/list/page/1',
  },

  // Debit Note (3)
  {
    id: 'debit-note-list',
    screenName: 'Debit Note List',
    group: 'Debit Note',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/debitnote/list/page/1',
  },
  {
    id: 'debit-note-add',
    screenName: 'Debit Note Add',
    group: 'Debit Note',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/debitnote/1/add',
  },
  {
    id: 'debit-note-view',
    screenName: 'Debit Note View',
    group: 'Debit Note',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/debitnote/1/view/46',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/debitnote/list/page/1',
  },

  // Credit Note (3)
  {
    id: 'credit-note-list',
    screenName: 'Credit Note List',
    group: 'Credit Note',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/creditnote/list/page/1',
  },
  {
    id: 'credit-note-add',
    screenName: 'Credit Note Add',
    group: 'Credit Note',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/creditnote/1/add',
  },
  {
    id: 'credit-note-view',
    screenName: 'Credit Note View',
    group: 'Credit Note',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/creditnote/1/view/149',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/creditnote/list/page/1',
  },

  // Chart of Accounts (2)
  {
    id: 'coa-list',
    screenName: 'CoA List',
    group: 'Chart of Accounts',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/generalledger/list/page/1',
  },
  {
    id: 'coa-add',
    screenName: 'CoA Add',
    group: 'Chart of Accounts',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/expense/generalledger/1/add',
  },
];

async function waitForSettled(page, initialDelayMs = 800) {
  await page.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {});
  await page.locator('main').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(initialDelayMs);
  await page
    .waitForFunction(
      () => {
        const spinners = Array.from(
          document.querySelectorAll(
            '.MuiCircularProgress-root, .MuiLinearProgress-root, .MuiSkeleton-root, .MuiDataGrid-rowSkeleton, [aria-busy="true"]'
          )
        );
        return spinners.every((el) => {
          const s = getComputedStyle(el);
          return s.display === 'none' || s.visibility === 'hidden' || el.getClientRects().length === 0;
        });
      },
      { timeout: 12000 }
    )
    .catch(() => {});
  await page.waitForTimeout(300);
}

async function navigateAndWait(page, url) {
  if (page.url() === url) {
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
  } else {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  }
  await waitForSettled(page, 900);
}

async function captureDom(page, scopeSelector = null) {
  return page.evaluate((scopeSel) => {
    const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
    const isGeneratedId = (id) => !id || /^:r[0-9a-zA-Z]+:$/.test(id) || /^mui-\d+$/i.test(id);
    const isGeneratedClass = (cls) =>
      !cls || /^css-[0-9a-zA-Z]+$/.test(cls) || (!/^Mui[A-Z]/.test(cls) && /^[a-z]{1,3}\d{3,}$/.test(cls));

    const root = scopeSel ? document.querySelector(scopeSel) : document.querySelector('main') || document.body;

    if (!root) {
      return {
        found: false,
        url: location.href,
        pageTitle: document.title,
        breadcrumbText: '',
        bodyTextLength: clean(document.body?.innerText).length,
        headings: [],
        tableHeaders: [],
        tabs: [],
        interactiveControls: [],
        dateGroups: [],
        toasts: [],
        hasMain: !!document.querySelector('main'),
      };
    }

    const isVisible = (el) => {
      if (!el) return false;
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };

    const getLabelText = (el) => {
      const aria = clean(el.getAttribute('aria-label'));
      const ariaBy = el.getAttribute('aria-labelledby');
      let labelledByText = '';
      if (ariaBy) {
        labelledByText = clean(
          ariaBy
            .split(/\s+/)
            .map((id) => document.getElementById(id)?.innerText || '')
            .join(' ')
        );
      }
      let htmlForText = '';
      if (el.id) {
        const lbl = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (lbl) htmlForText = clean(lbl.innerText);
      }
      const fcLabel = clean(el.closest('.MuiFormControl-root')?.querySelector('label')?.innerText || '');
      const parentLabel = clean(el.closest('label')?.innerText || '');
      return {
        aria,
        labelledByText,
        htmlForText,
        fcLabel,
        parentLabel,
        best: aria || htmlForText || fcLabel || parentLabel || labelledByText || '',
      };
    };

    const getNearestHeading = (el) => {
      const fc = el.closest('.MuiFormControl-root');
      let cur = fc || el.parentElement;
      for (let d = 0; d < 4 && cur && cur !== root; d++) {
        const h = cur.querySelector('h1, h2, h3, h4, h5, h6, legend');
        if (h && clean(h.innerText)) return clean(h.innerText);
        cur = cur.parentElement;
      }
      return '';
    };

    const getRole = (el) => {
      const explicit = el.getAttribute('role');
      if (explicit) return explicit;
      const tag = el.tagName.toLowerCase();
      const type = (el.getAttribute('type') || '').toLowerCase();
      if (tag === 'button') return 'button';
      if (tag === 'a' && el.hasAttribute('href')) return 'link';
      if (tag === 'select') return 'combobox';
      if (tag === 'textarea') return 'textbox';
      if (tag === 'input') {
        if (type === 'checkbox') return 'checkbox';
        if (type === 'radio') return 'radio';
        if (type === 'number') return 'spinbutton';
        if (type === 'submit' || type === 'button' || type === 'reset') return 'button';
        if (type === 'file') return 'file';
        return 'textbox';
      }
      return tag;
    };

    const headings = Array.from(root.querySelectorAll('h1, h2, h3, h4, h5, h6'))
      .filter(isVisible)
      .map((h) => ({ tag: h.tagName.toLowerCase(), text: clean(h.innerText) }))
      .filter((h) => h.text);

    const tabs = Array.from(root.querySelectorAll('[role="tab"]'))
      .filter(isVisible)
      .map((t) => ({
        text: clean(t.innerText),
        selected: t.getAttribute('aria-selected') === 'true',
      }));

    const tableHeaders = Array.from(
      root.querySelectorAll('[role="columnheader"], thead th, .MuiDataGrid-columnHeaderTitle')
    )
      .filter(isVisible)
      .map((th) => clean(th.innerText))
      .filter(Boolean);

    const dateGroups = Array.from(root.querySelectorAll('[role="group"]'))
      .filter(isVisible)
      .map((g) => ({
        groupLabel: getLabelText(g).best,
        required: /\*/.test(getLabelText(g).best),
      }));

    const selector = [
      'input:not([type="hidden"])',
      'textarea',
      'select',
      'button',
      'a[href]',
      '[role="button"]',
      '[role="combobox"]',
      '[role="textbox"]',
      '[role="spinbutton"]',
      '[role="checkbox"]',
      '[role="radio"]',
      '[role="switch"]',
      '[role="tab"]',
      '[role="menuitem"]',
    ].join(', ');

    const rawControls = Array.from(root.querySelectorAll(selector));
    const seen = new Set();
    const interactiveControls = [];

    for (const el of rawControls) {
      if (seen.has(el)) continue;
      seen.add(el);

      const tag = el.tagName.toLowerCase();
      const inputType = (el.getAttribute('type') || '').toLowerCase();
      const isFileInput = tag === 'input' && inputType === 'file';
      if (!isFileInput && !isVisible(el)) continue;

      if (el.closest('.MuiTablePagination-root, .MuiDataGrid-footerContainer')) continue;
      if (el.getAttribute('aria-hidden') === 'true' && tag === 'input') continue;

      const role = getRole(el);
      const lbl = getLabelText(el);
      const placeholder = clean(el.getAttribute('placeholder'));
      const testId = clean(el.getAttribute('data-testid'));
      const stableId = !isGeneratedId(el.id) ? el.id : '';
      const stableNameAttr = clean(el.getAttribute('name'));
      const title = clean(el.getAttribute('title'));
      const textContent =
        tag === 'button' || tag === 'a' || role === 'button' || role === 'tab' || role === 'menuitem'
          ? clean(el.innerText || title)
          : '';
      const nearestHeading = getNearestHeading(el);
      const groupEl = el.closest('[role="group"]');
      const groupLabel = groupEl ? getLabelText(groupEl).best : '';

      const td = el.closest('td');
      const tr = el.closest('tr');
      const inTable = !!(td && tr);
      let colIndex = null;
      let columnHeader = '';
      if (inTable) {
        const tds = Array.from(tr.children);
        colIndex = tds.indexOf(td);
        if (colIndex >= 0 && tableHeaders[colIndex]) columnHeader = tableHeaders[colIndex];
      }

      const name = lbl.best || textContent || placeholder || title || '';
      const required =
        el.required ||
        el.getAttribute('aria-required') === 'true' ||
        /\*/.test(lbl.best) ||
        /\*/.test(nearestHeading) ||
        /\*/.test(groupLabel);

      const disabled = !!(el.disabled || el.getAttribute('aria-disabled') === 'true');
      const readOnly = !!(el.readOnly || el.getAttribute('aria-readonly') === 'true');
      const defaultValue =
        tag === 'input' || tag === 'textarea' || tag === 'select'
          ? el.type === 'checkbox' || el.type === 'radio'
            ? String(el.checked)
            : String(el.value ?? '')
          : clean(el.innerText);

      const stableClasses = Array.from(el.classList || []).filter((c) => !isGeneratedClass(c));
      let locatorPriority = 'stable CSS';
      let locatorHint = '';
      if (role && name && role !== 'file') {
        locatorPriority = 'getByRole';
        locatorHint = `page.getByRole('${role}', { name: '${name}' })`;
      } else if (lbl.best) {
        locatorPriority = 'getByLabel';
        locatorHint = `page.getByLabel('${lbl.best}')`;
      } else if (placeholder) {
        locatorPriority = 'getByPlaceholder';
        locatorHint = `page.getByPlaceholder('${placeholder}')`;
      } else if (testId) {
        locatorPriority = 'getByTestId';
        locatorHint = `page.getByTestId('${testId}')`;
      } else if (stableId) {
        locatorPriority = 'stable CSS';
        locatorHint = `page.locator('#${stableId}')`;
      } else if (stableNameAttr) {
        locatorPriority = 'stable CSS';
        locatorHint = `page.locator('${tag}[name="${stableNameAttr}"]')`;
      } else if (stableClasses.length > 0) {
        locatorHint = `page.locator('${tag}.${stableClasses.slice(0, 2).join('.')}')`;
      } else {
        locatorHint = `page.locator('${tag}')`;
      }

      interactiveControls.push({
        tag,
        role,
        inputType: inputType || (tag === 'select' ? 'select' : tag === 'textarea' ? 'textarea' : ''),
        name,
        labelText: lbl.best,
        nearestHeading,
        groupLabel,
        placeholder,
        testId,
        stableId,
        stableNameAttr,
        required,
        disabled,
        readOnly,
        defaultValue,
        min: el.getAttribute('min'),
        max: el.getAttribute('max'),
        maxLength: el.getAttribute('maxlength'),
        inTable,
        colIndex,
        columnHeader,
        unlabelledCell: inTable && !lbl.best && !placeholder && !textContent,
        locatorPriority,
        locatorHint,
      });
    }

    const toasts = Array.from(
      document.querySelectorAll('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root')
    )
      .filter(isVisible)
      .map((t) => clean(t.innerText))
      .filter(Boolean);

    const paginationText = clean(
      document.querySelector('.MuiTablePagination-root, .MuiDataGrid-footerContainer')?.innerText || ''
    );

    return {
      found: true,
      url: location.href,
      pageTitle: document.title,
      breadcrumbText: clean(root.querySelector('nav[aria-label*="breadcrumb" i]')?.innerText || ''),
      bodyTextLength: clean(document.body?.innerText).length,
      headings,
      tabs,
      tableHeaders: [...new Set(tableHeaders)],
      paginationText,
      interactiveControls,
      dateGroups,
      toasts,
      hasMain: !!document.querySelector('main'),
    };
  }, scopeSelector);
}

async function captureViewFields(page) {
  return page
    .evaluate(() => {
      const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
      const main = document.querySelector('main');
      if (!main) return [];
      const lines = (main.innerText || '')
        .split('\n')
        .map(clean)
        .filter(Boolean);
      return lines.slice(0, 80);
    })
    .catch(() => []);
}

async function captureToastsAndErrors(page) {
  const toasts = await page
    .locator('[role="alert"], .Toastify__toast, .MuiAlert-root, .MuiSnackbar-root')
    .allInnerTexts()
    .then((arr) => [...new Set(arr.map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean))])
    .catch(() => []);

  const inlineErrors = await page
    .locator('.MuiFormHelperText-root.Mui-error, .Mui-error p, p.Mui-error')
    .allInnerTexts()
    .then((arr) => [...new Set(arr.map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean))])
    .catch(() => []);

  const invalidFields = await page
    .evaluate(() => {
      const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
      const out = [];
      for (const el of document.querySelectorAll(
        '[aria-invalid="true"], .Mui-error input, .Mui-error [role="combobox"]'
      )) {
        const fc = el.closest('.MuiFormControl-root');
        const lbl = clean(
          fc?.querySelector('label')?.innerText ||
            el.getAttribute('aria-label') ||
            el.getAttribute('placeholder') ||
            ''
        );
        const msg = clean(fc?.querySelector('.MuiFormHelperText-root')?.innerText || '');
        if (lbl || msg) out.push({ field: lbl, message: msg });
      }
      return out;
    })
    .catch(() => []);

  return { toasts, inlineErrors, invalidFields };
}

async function readDropdownOptions(page) {
  const dropdownResults = [];

  // 1. Native <select>
  const selectCount = await page.locator('main select').count().catch(() => 0);
  for (let i = 0; i < selectCount; i++) {
    const sel = page.locator('main select').nth(i);
    if (!(await sel.isVisible().catch(() => false))) continue;
    const opts = await sel.evaluate((el) => {
      const all = Array.from(el.options).map((o) => ({
        text: (o.textContent || '').trim(),
        disabled: o.disabled,
      }));
      return { total: all.length, first15: all.slice(0, 15), hasMore: all.length > 15 };
    });
    dropdownResults.push({
      kind: 'native-select',
      index: i,
      options: opts.first15,
      totalOptions: opts.total,
      hasMore: opts.hasMore,
    });
  }

  // 2. MUI comboboxes / Autocompletes
  const comboboxes = page.locator('main [role="combobox"]');
  const comboCount = await comboboxes.count().catch(() => 0);
  for (let i = 0; i < comboCount; i++) {
    const cb = comboboxes.nth(i);
    if (!(await cb.isVisible().catch(() => false))) continue;

    const meta = await cb
      .evaluate((el) => {
        const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
        const inPagination = !!el.closest('.MuiTablePagination-root, .MuiDataGrid-footerContainer');
        const disabled = !!(el.disabled || el.getAttribute('aria-disabled') === 'true');
        const ariaLabel = clean(el.getAttribute('aria-label'));
        const lbl = clean(el.closest('.MuiFormControl-root')?.querySelector('label')?.innerText || '');
        const ph = clean(el.getAttribute('placeholder'));
        let nearestHeading = '';
        let cur = el.closest('.MuiFormControl-root') || el;
        for (let d = 0; d < 4 && cur; d++) {
          const h = cur.querySelector('h6, h5, h4, label');
          if (h && clean(h.innerText)) {
            nearestHeading = clean(h.innerText);
            break;
          }
          cur = cur.parentElement;
        }
        return {
          tag: el.tagName.toLowerCase(),
          name: ariaLabel || lbl || ph || nearestHeading || `combobox#${el.tagName}`,
          nearestHeading,
          disabled,
          inPagination,
          currentValue: el.tagName === 'INPUT' ? el.value : clean(el.innerText),
        };
      })
      .catch(() => null);

    if (!meta || meta.inPagination || meta.disabled) continue;

    try {
      await cb.scrollIntoViewIfNeeded().catch(() => {});
      const autoRoot = cb.locator('xpath=ancestor::*[contains(@class,"MuiAutocomplete-root")][1]');
      if ((await autoRoot.count()) > 0) {
        const openBtn = autoRoot.locator('button[aria-label="Open"], button.MuiAutocomplete-popupIndicator').first();
        if (await openBtn.isVisible().catch(() => false)) {
          await openBtn.click({ timeout: 4000 });
        } else {
          await cb.click({ timeout: 4000 });
        }
      } else {
        await cb.click({ timeout: 4000 });
      }

      const listbox = page.getByRole('listbox').first();
      const appeared = await listbox
        .waitFor({ state: 'visible', timeout: 2500 })
        .then(() => true)
        .catch(() => false);
      if (appeared) {
        await page.waitForTimeout(300);
        const optData = await listbox.evaluate((lb) => {
          const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
          const opts = Array.from(lb.querySelectorAll('[role="option"]')).map((o) => ({
            text: clean(o.innerText),
            disabled: o.getAttribute('aria-disabled') === 'true',
          }));
          return { total: opts.length, options: opts.slice(0, 15), hasMore: opts.length > 15 };
        });
        dropdownResults.push({
          kind: meta.tag === 'input' ? 'autocomplete-combobox' : 'mui-select',
          name: meta.name,
          nearestHeading: meta.nearestHeading,
          currentValue: meta.currentValue,
          options: optData.options,
          totalVisibleOptions: optData.total,
          hasMore: optData.hasMore,
        });
      } else {
        dropdownResults.push({
          kind: meta.tag === 'input' ? 'autocomplete-combobox' : 'mui-select',
          name: meta.name,
          nearestHeading: meta.nearestHeading,
          currentValue: meta.currentValue,
          options: [],
          totalVisibleOptions: 0,
          hasMore: false,
          note: 'Listbox did not open on click (may require typing or parent selection)',
        });
      }
    } catch (err) {
      dropdownResults.push({
        kind: meta.tag === 'input' ? 'autocomplete-combobox' : 'mui-select',
        name: meta.name,
        error: err.message,
      });
    } finally {
      await page.keyboard.press('Escape').catch(() => {});
      await page.waitForTimeout(200);
      if (await page.getByRole('listbox').first().isVisible().catch(() => false)) {
        await page.locator('main h1, main h6').first().click({ force: true }).catch(() => {});
        await page.waitForTimeout(200);
      }
    }
  }

  // 3. React-Select custom dropdowns (outside role="combobox" if any)
  const rsControls = page.locator('main [class*="select__control"]');
  const rsCount = await rsControls.count().catch(() => 0);
  for (let i = 0; i < rsCount; i++) {
    const rs = rsControls.nth(i);
    if (!(await rs.isVisible().catch(() => false))) continue;
    const label = await rs
      .evaluate((el) => {
        const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
        const fc = el.closest('.MuiFormControl-root, .form-group, div');
        return clean(fc?.querySelector('label, h6, h5')?.innerText || el.innerText || `react-select-${i}`);
      })
      .catch(() => `react-select-${i}`);
    try {
      await rs.click({ timeout: 3000 });
      await page.waitForTimeout(300);
      const opts = await page
        .locator('[class*="select__option"], [role="option"]')
        .allInnerTexts()
        .then((arr) => arr.map((s) => s.trim()).filter(Boolean))
        .catch(() => []);
      dropdownResults.push({
        kind: 'react-select',
        name: label,
        options: opts.slice(0, 15).map((t) => ({ text: t, disabled: false })),
        totalVisibleOptions: opts.length,
        hasMore: opts.length > 15,
      });
    } catch (err) {
      dropdownResults.push({ kind: 'react-select', name: label, error: err.message });
    } finally {
      await page.keyboard.press('Escape').catch(() => {});
      await page.waitForTimeout(150);
    }
  }

  return dropdownResults;
}

async function inspectListPanels(page) {
  const extras = { filterPopoverControls: [], columnControls: [], rowActions: [] };

  // Search / Filter button (often renders in a MUI Portal outside <main>)
  const filterBtn = page
    .locator('main button[aria-label*="filter" i], main button:has-text("Filter"), main button:has-text("Search")')
    .first();
  if (await filterBtn.isVisible().catch(() => false)) {
    try {
      await filterBtn.click({ timeout: 3000 });
      await page.waitForTimeout(350);
      const popoverDom = await captureDom(page, '#filter-popover, .MuiPopover-paper, [role="dialog"], [role="tooltip"]');
      if (popoverDom.found) {
        extras.filterPopoverControls = popoverDom.interactiveControls;
      }
      await page.keyboard.press('Escape').catch(() => {});
      await page.waitForTimeout(200);
    } catch {
      // ignore
    }
  }

  // Columns button
  const colsBtn = page.getByRole('button', { name: /columns/i }).first();
  if (await colsBtn.isVisible().catch(() => false)) {
    try {
      await colsBtn.click({ timeout: 3000 });
      await page.waitForTimeout(300);
      const tooltipDom = await captureDom(page, '[role="tooltip"], .MuiPopover-paper');
      if (tooltipDom.found) extras.columnControls = tooltipDom.interactiveControls;
      await page.keyboard.press('Escape').catch(() => {});
      await page.waitForTimeout(200);
    } catch {
      // ignore
    }
  }

  // First row action menu (MoreVert / Actions)
  const firstRowAction = page.locator('main tbody tr button, main .MuiDataGrid-row button').first();
  if (await firstRowAction.isVisible().catch(() => false)) {
    try {
      await firstRowAction.click({ timeout: 3000 });
      await page.waitForTimeout(300);
      const menuItems = await page
        .locator('[role="menuitem"], .MuiMenuItem-root')
        .allInnerTexts()
        .then((arr) => [...new Set(arr.map((s) => s.trim()).filter(Boolean))])
        .catch(() => []);
      extras.rowActions = menuItems;
      await page.keyboard.press('Escape').catch(() => {});
      await page.waitForTimeout(200);
    } catch {
      // ignore
    }
  }

  return extras;
}

async function probeConditionalControls(page) {
  const findings = [];
  const toggles = page.locator(
    'main input[type="checkbox"]:not([disabled]), main [role="switch"]:not([aria-disabled="true"]), main input[type="radio"]:not([disabled])'
  );
  const count = Math.min(await toggles.count().catch(() => 0), 10);

  for (let i = 0; i < count; i++) {
    const ctrl = toggles.nth(i);
    if (!(await ctrl.isVisible().catch(() => false))) continue;

    const meta = await ctrl
      .evaluate((el) => {
        const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
        const lbl = clean(
          el.closest('label')?.innerText ||
            el.closest('.MuiFormControlLabel-root')?.innerText ||
            el.getAttribute('aria-label') ||
            el.id ||
            'unnamed-toggle'
        );
        return {
          label: lbl,
          type: el.getAttribute('type') || el.getAttribute('role') || 'toggle',
          checked: !!el.checked || el.getAttribute('aria-checked') === 'true',
        };
      })
      .catch(() => null);

    if (!meta) continue;
    // Skip already-selected radios to avoid redundant clicks
    if (meta.type === 'radio' && meta.checked) continue;

    try {
      const before = await captureDom(page);
      const beforeKeys = new Set(
        before.interactiveControls.map((c) => `${c.role}:${c.labelText || c.name || c.placeholder}`)
      );

      await ctrl.click({ timeout: 3000 });
      await page.waitForTimeout(400);

      const after = await captureDom(page);
      const afterKeys = new Set(
        after.interactiveControls.map((c) => `${c.role}:${c.labelText || c.name || c.placeholder}`)
      );

      const revealed = after.interactiveControls
        .filter((c) => !beforeKeys.has(`${c.role}:${c.labelText || c.name || c.placeholder}`))
        .map((c) => ({ name: c.labelText || c.name || c.placeholder, role: c.role, required: c.required }));

      const hidden = before.interactiveControls
        .filter((c) => !afterKeys.has(`${c.role}:${c.labelText || c.name || c.placeholder}`))
        .map((c) => ({ name: c.labelText || c.name || c.placeholder, role: c.role }));

      if (revealed.length > 0 || hidden.length > 0) {
        findings.push({
          probe: `Toggled ${meta.type} "${meta.label}"`,
          revealedFields: revealed,
          hiddenFields: hidden,
        });
      }

      // Restore checkbox/switch back to original state
      if (meta.type !== 'radio') {
        await ctrl.click({ timeout: 3000 }).catch(() => {});
        await page.waitForTimeout(250);
      }
    } catch {
      // ignore non-interactive or obstructed toggles
    }
  }

  return findings;
}

async function runInputBehaviorProbes(page) {
  const anomalies = [];
  const inputs = page.locator(
    'main input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([disabled]):not([readonly])'
  );
  const count = Math.min(await inputs.count().catch(() => 0), 18);

  const numericLikeLabel = /amount|balance|opening|credit|debit|number|no\b|code|qty|price|rate|percent|%|phone|mobile|ifsc|account\s*no/i;

  for (let i = 0; i < count; i++) {
    const inp = inputs.nth(i);
    if (!(await inp.isVisible().catch(() => false))) continue;

    const info = await inp
      .evaluate((el) => {
        const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
        const lbl = clean(
          el.closest('.MuiFormControl-root')?.querySelector('label')?.innerText ||
            el.getAttribute('aria-label') ||
            el.getAttribute('placeholder') ||
            el.id ||
            'unnamed'
        );
        return {
          label: lbl,
          type: (el.type || 'text').toLowerCase(),
          role: el.getAttribute('role') || '',
          inDateGroup: !!el.closest('[role="group"]'),
        };
      })
      .catch(() => null);

    if (!info || info.role === 'combobox' || info.inDateGroup) continue;

    const orig = await inp.inputValue().catch(() => '');

    if (info.type === 'number') {
      await inp.fill('-5').catch(() => {});
      const val = await inp.inputValue().catch(() => '');
      if (val === '-5') {
        anomalies.push({
          field: info.label,
          type: info.type,
          issue: 'Numeric field accepted negative value "-5"',
        });
      } else if (val === '5') {
        anomalies.push({
          field: info.label,
          type: info.type,
          issue: 'Numeric field stripped negative sign ("-5" became "5")',
        });
      }
      await inp.fill(orig).catch(() => {});
    } else if (info.type === 'text' && numericLikeLabel.test(info.label)) {
      await inp.fill('abc!@#').catch(() => {});
      const valSpecial = await inp.inputValue().catch(() => '');
      await inp.fill('-5').catch(() => {});
      const valNeg = await inp.inputValue().catch(() => '');

      if (valSpecial === 'abc!@#' || valNeg === '-5') {
        anomalies.push({
          field: info.label,
          type: info.type,
          issue: `Text field accepted unexpected input (special="${valSpecial}", neg="${valNeg}")`,
        });
      }
      await inp.fill(orig).catch(() => {});
    }
  }

  return anomalies;
}

async function testEmptySave(page) {
  const saveBtn = page.getByRole('button', { name: /^(SAVE|Save|SUBMIT|Submit)$/i }).first();
  if (!(await saveBtn.isVisible().catch(() => false))) {
    return { tested: false, reason: 'No visible SAVE/SUBMIT button' };
  }
  await saveBtn.click({ timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(1000);
  const errors = await captureToastsAndErrors(page);
  return {
    tested: true,
    urlAfterSave: page.url(),
    ...errors,
  };
}

async function main() {
  const startedAt = Date.now();

  if (!fs.existsSync(AUTH_FILE)) {
    console.error(`Missing ${AUTH_FILE}. Run: npx playwright test --project=setup --reporter=list`);
    process.exit(1);
  }

  fs.mkdirSync(JSON_DIR, { recursive: true });
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    storageState: AUTH_FILE,
    viewport: { width: 1920, height: 1080 },
  });
  const page = await context.newPage();

  const statusLines = [
    `Bank & Cash Extraction Run — ${new Date().toISOString()}`,
    'id | screenName | status | controls | dropdowns | issues',
    '--------------------------------------------------------------------------------------------------------------',
  ];

  console.log(`Starting Bank & Cash extraction for ${SCREENS.length} screens...`);

  for (let idx = 0; idx < SCREENS.length; idx++) {
    const screen = SCREENS[idx];
    const screenStart = Date.now();
    const prefix = `[${idx + 1}/${SCREENS.length}] ${screen.id}`;
    console.log(`${prefix} -> ${screen.url}`);

    const result = {
      id: screen.id,
      screenName: screen.screenName,
      group: screen.group,
      type: screen.type,
      requestedUrl: screen.url,
      finalUrl: '',
      status: 'OK',
      issues: [],
      dom: null,
      viewFields: [],
      dropdowns: [],
      listExtras: null,
      conditionalProbes: [],
      inputAnomalies: [],
      emptySaveValidation: null,
      screenshotPath: `scripts/extraction/output/screenshots/bank-cash/${screen.id}.png`,
    };

    try {
      await navigateAndWait(page, screen.url);
      result.finalUrl = page.url();

      if (result.finalUrl.includes('sso.accozen.co.in')) {
        result.status = 'AUTH_REDIRECT';
        result.issues.push(
          'Redirected to SSO login — refresh .auth/user.json with: npx playwright test --project=setup --reporter=list'
        );
        console.error(`${prefix} AUTH_REDIRECT! Stopping early.`);
        fs.writeFileSync(path.join(JSON_DIR, `${screen.id}.json`), JSON.stringify(result, null, 2));
        statusLines.push(`${screen.id} | ${screen.screenName} | AUTH_REDIRECT | 0 | 0 | SSO login required`);
        break;
      }

      const dom = await captureDom(page);
      result.dom = dom;

      if (!dom.found || !dom.hasMain || dom.bodyTextLength < 30) {
        result.status = 'LOAD_ISSUE';
        result.issues.push(`Page main container missing or empty (bodyTextLength=${dom.bodyTextLength})`);
      }

      const expectedHash = screen.url.split('#')[1] || '';
      if (expectedHash && !result.finalUrl.includes(expectedHash)) {
        result.status = result.status === 'OK' ? 'REDIRECTED' : result.status;
        result.issues.push(`URL redirected from ${screen.url} to ${result.finalUrl}`);
      }

      // Take clean full-page screenshot first before any probes
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${screen.id}.png`),
        fullPage: true,
      });

      if (screen.type === 'view') {
        result.viewFields = await captureViewFields(page);
      }

      // Read dropdown options on all screens (Add, Edit, List, View)
      result.dropdowns = await readDropdownOptions(page);

      if (screen.type === 'list') {
        result.listExtras = await inspectListPanels(page);
      }

      // Safe probes on Add screens ONLY (never mutate Edit or live records)
      if (screen.type === 'add') {
        result.conditionalProbes = await probeConditionalControls(page);
        result.inputAnomalies = await runInputBehaviorProbes(page);

        // Reload clean Add page before empty SAVE validation
        await navigateAndWait(page, screen.url);
        result.emptySaveValidation = await testEmptySave(page);
        if (
          result.emptySaveValidation.tested &&
          result.emptySaveValidation.inlineErrors.length === 0 &&
          result.emptySaveValidation.toasts.length === 0
        ) {
          result.issues.push('Empty SAVE showed no inline or toast validation text');
        }
      }

      const count = dom.interactiveControls?.length || 0;
      const elapsedSec = ((Date.now() - screenStart) / 1000).toFixed(1);
      console.log(
        `${prefix} ${result.status} (${count} controls, ${result.dropdowns.length} dropdowns, ${elapsedSec}s)`
      );
      statusLines.push(
        `${screen.id} | ${screen.screenName} | ${result.status} | ${count} | ${result.dropdowns.length} | ${
          result.issues.join('; ') || 'ok'
        }`
      );
    } catch (err) {
      result.status = 'FAIL';
      result.issues.push(err.message);
      console.error(`${prefix} FAIL: ${err.message}`);
      statusLines.push(`${screen.id} | ${screen.screenName} | FAIL | 0 | 0 | ${err.message}`);
      await page
        .screenshot({
          path: path.join(SCREENSHOT_DIR, `${screen.id}.png`),
          fullPage: true,
        })
        .catch(() => {});
    }

    fs.writeFileSync(path.join(JSON_DIR, `${screen.id}.json`), JSON.stringify(result, null, 2));
  }

  const totalSec = ((Date.now() - startedAt) / 1000).toFixed(1);
  statusLines.push(`Total elapsed: ${totalSec}s`);
  fs.writeFileSync(STATUS_FILE, statusLines.join('\n') + '\n');
  await browser.close();
  console.log(`\nBank & Cash extraction finished in ${totalSec}s. Status written to ${STATUS_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
