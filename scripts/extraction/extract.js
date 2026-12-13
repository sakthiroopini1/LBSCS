const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const { chromium } = require('@playwright/test');

const AUTH_FILE = path.resolve(__dirname, '../../.auth/user.json');
const JSON_DIR = path.resolve(__dirname, 'output/json');
const SCREENSHOT_DIR = path.resolve(__dirname, 'output/screenshots');
const STATUS_FILE = path.resolve(__dirname, 'output/run-status.txt');

const BETA_ROOT_URL =
  process.env.BETA_ROOT_URL || 'https://lbscsv2react.accozen.co.in/v2/#/';

const VENDORS = ['Sakthi USD Customer', 'Balaji'];

const SCREENS = [
  {
    id: 'purchase-invoice-list',
    screenName: 'Purchase Invoice List',
    group: 'Purchase Invoice',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/list/page/1',
  },
  {
    id: 'purchase-invoice-add',
    screenName: 'Purchase Invoice Add',
    group: 'Purchase Invoice',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/add',
  },
  {
    id: 'purchase-invoice-edit',
    screenName: 'Purchase Invoice Edit',
    group: 'Purchase Invoice',
    type: 'edit',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/list/page/1',
  },
  {
    id: 'purchase-invoice-view',
    screenName: 'Purchase Invoice View',
    group: 'Purchase Invoice',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/list/page/1',
  },
  {
    id: 'purchase-payment-list',
    screenName: 'Purchase Payment List',
    group: 'Purchase Payment',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/list/page/1',
  },
  {
    id: 'purchase-payment-add',
    screenName: 'Purchase Payment Add',
    group: 'Purchase Payment',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseAdvPayReceipt/1/add',
  },
  {
    id: 'purchase-payment-view',
    screenName: 'Purchase Payment View',
    group: 'Purchase Payment',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/1/view/133',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/list/page/1',
  },
  {
    id: 'purchase-payment-return-list',
    screenName: 'Purchase Payment Return List',
    group: 'Purchase Payment Return',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/list/page/1',
  },
  {
    id: 'purchase-payment-return-add',
    screenName: 'Purchase Payment Return Add',
    group: 'Purchase Payment Return',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchasepaymentreturn/1/add',
  },
  {
    id: 'purchase-payment-return-view',
    screenName: 'Purchase Payment Return View',
    group: 'Purchase Payment Return',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchasepaymentreturn/1/view/124',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/list/page/1',
  },
  {
    id: 'goods-received-note-list',
    screenName: 'Goods Received Note List',
    group: 'Goods Received Note',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/goodsReceivedNote/list/page/1',
  },
  {
    id: 'goods-received-note-add',
    screenName: 'Goods Received Note Add',
    group: 'Goods Received Note',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/add',
  },
  {
    id: 'goods-received-note-edit',
    screenName: 'Goods Received Note Edit',
    group: 'Goods Received Note',
    type: 'edit',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/edit/3',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/goodsReceivedNote/list/page/1',
  },
  {
    id: 'goods-received-note-view',
    screenName: 'Goods Received Note View',
    group: 'Goods Received Note',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/view/3',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/goodsReceivedNote/list/page/1',
  },
  {
    id: 'purchase-order-list',
    screenName: 'Purchase Order List',
    group: 'Purchase Order',
    type: 'list',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseestimate/list/page/1',
  },
  {
    id: 'purchase-order-add',
    screenName: 'Purchase Order Add',
    group: 'Purchase Order',
    type: 'add',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/add',
  },
  {
    id: 'purchase-order-view',
    screenName: 'Purchase Order View',
    group: 'Purchase Order',
    type: 'view',
    url: 'https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/4',
    listUrl: 'https://lbscsv2react.accozen.co.in/v2/#/purchaseestimate/list/page/1',
  },
];

async function waitForSettled(page, initialDelayMs = 800) {
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  await page.locator('main').first().waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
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
      !cls || /^css-[0-9a-zA-Z]+$/.test(cls) || /^Mui[A-Z]/.test(cls) === false && /^[a-z]{1,3}\d{3,}$/.test(cls);

    const root = scopeSel
      ? document.querySelector(scopeSel)
      : document.querySelector('main') || document.body;

    if (!root) {
      return {
        found: false,
        url: location.href,
        pageTitle: document.title,
        breadcrumbText: '',
        bodyTextLength: clean(document.body?.innerText).length,
        headings: [],
        tableHeaders: [],
        interactiveControls: [],
        dateGroups: [],
        toasts: [],
        hasMain: !!document.querySelector('main'),
      };
    }

    const isVisible = (el, allowFileInput = false) => {
      if (!el || !el.isConnected) return false;
      if (allowFileInput && el.tagName === 'INPUT' && (el.getAttribute('type') || '').toLowerCase() === 'file') {
        return true;
      }
      if (el.getAttribute('aria-hidden') === 'true' || el.classList.contains('MuiSelect-nativeInput')) {
        return false;
      }
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden') return false;
      const tp = (el.getAttribute('type') || '').toLowerCase();
      const isMuiHiddenInput =
        el.tagName === 'INPUT' &&
        (tp === 'checkbox' || tp === 'radio') &&
        !!el.closest('label, .MuiCheckbox-root, .MuiRadio-root, .MuiSwitch-root');
      if (!isMuiHiddenInput && Number(s.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };

    const getSection = (el) => {
      if (el.closest('[role="dialog"]')) return 'dialog';
      if (el.closest('[role="tooltip"]')) return 'tooltip';
      if (el.closest('header, .MuiAppBar-root')) return 'global_header';
      if (el.closest('nav, .MuiDrawer-root')) return 'sidebar';
      return 'main_content';
    };

    const getNearestHeadingText = (el) => {
      const container = el.closest('.MuiGrid-item, .MuiFormControl-root, td, [role="gridcell"], div');
      let cur = el.closest('.MuiFormControl-root') || el;
      for (let depth = 0; depth < 5 && cur; depth++) {
        const heading = cur.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6, :scope > div > h6, :scope > label');
        if (heading && isVisible(heading)) {
          const t = clean(heading.innerText);
          if (t && t.length < 80) return t;
        }
        let prev = cur.previousElementSibling;
        if (prev && /^H[1-6]$/.test(prev.tagName) && isVisible(prev)) {
          const t = clean(prev.innerText);
          if (t && t.length < 80) return t;
        }
        cur = cur.parentElement;
      }
      if (container) {
        const h = container.querySelector('h6, h5, h4, label');
        if (h && isVisible(h)) {
          const t = clean(h.innerText);
          if (t && t.length < 80) return t;
        }
      }
      return '';
    };

    const getAccessibleName = (el) => {
      const ariaLabel = clean(el.getAttribute('aria-label'));
      if (ariaLabel) return ariaLabel;
      const labelledBy = el.getAttribute('aria-labelledby');
      if (labelledBy) {
        const txt = labelledBy
          .split(/\s+/)
          .map((id) => clean(document.getElementById(id)?.innerText))
          .filter(Boolean)
          .join(' ');
        if (txt) return txt;
      }
      if (el.id) {
        const lbl = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (lbl) {
          const t = clean(lbl.innerText);
          if (t) return t;
        }
      }
      const wrapLbl = el.closest('label');
      if (wrapLbl) {
        const t = clean(wrapLbl.innerText);
        if (t) return t;
      }
      const ph = clean(el.getAttribute('placeholder'));
      if (ph) return ph;
      const title = clean(el.getAttribute('title'));
      if (title) return title;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        const muiField = el.closest('.MuiFormControl-root');
        const muiLbl = muiField?.querySelector('label');
        if (muiLbl) {
          const t = clean(muiLbl.innerText);
          if (t) return t;
        }
      }
      if (el.getAttribute('role') === 'combobox' && el.tagName === 'DIV') {
        const muiField = el.closest('.MuiFormControl-root');
        const muiLbl = muiField?.querySelector('label');
        const lblTxt = clean(muiLbl?.innerText);
        if (lblTxt) return lblTxt;
      }
      if (el.tagName === 'BUTTON' || el.tagName === 'A' || el.getAttribute('role') === 'tab' || el.getAttribute('role') === 'menuitem') {
        return clean(el.innerText) || '';
      }
      return '';
    };

    const getGroupLabel = (el) => {
      const grp = el.closest('[role="group"]');
      if (!grp) return null;
      const aria = clean(grp.getAttribute('aria-label'));
      if (aria) return aria;
      const lby = grp.getAttribute('aria-labelledby');
      if (lby) {
        const t = lby
          .split(/\s+/)
          .map((id) => clean(document.getElementById(id)?.innerText))
          .filter(Boolean)
          .join(' ');
        if (t) return t;
      }
      const fc = grp.closest('.MuiFormControl-root');
      const lbl = fc?.querySelector('label');
      if (lbl) return clean(lbl.innerText);
      const nearest = getNearestHeadingText(grp);
      return nearest || null;
    };

    const getRole = (el) => {
      const explicit = el.getAttribute('role');
      if (explicit) return explicit;
      const tag = el.tagName.toLowerCase();
      if (tag === 'button') return 'button';
      if (tag === 'a') return 'link';
      if (tag === 'textarea') return 'textbox';
      if (tag === 'select') return 'combobox';
      if (tag === 'input') {
        const tp = (el.getAttribute('type') || 'text').toLowerCase();
        if (tp === 'checkbox') return 'checkbox';
        if (tp === 'radio') return 'radio';
        if (tp === 'search') return 'searchbox';
        if (tp === 'submit' || tp === 'button' || tp === 'reset') return 'button';
        if (tp === 'number') return 'spinbutton';
        if (tp === 'file') return 'file';
        return 'textbox';
      }
      return tag;
    };

    const getTableCellInfo = (el) => {
      const td = el.closest('td, [role="gridcell"]');
      if (!td) return null;
      const tr = td.closest('tr, [role="row"]');
      if (!tr) return null;
      const table = tr.closest('table, [role="grid"]');
      if (!table) return null;
      const cells = Array.from(tr.children);
      const colIndex = cells.indexOf(td);
      const headerEls = Array.from(table.querySelectorAll('thead th, [role="columnheader"]'));
      const headerText = colIndex >= 0 && headerEls[colIndex] ? clean(headerEls[colIndex].innerText) : '';
      const bodyRows = Array.from(table.querySelectorAll('tbody tr, .MuiDataGrid-row'));
      const rowIndex = Math.max(0, bodyRows.indexOf(tr));
      return { rowIndex, colIndex, columnHeader: headerText };
    };

    const buildStableCss = (el) => {
      const tag = el.tagName.toLowerCase();
      if (el.id && !isGeneratedId(el.id)) {
        return `#${el.id}`;
      }
      const testId = el.getAttribute('data-testid') || el.getAttribute('data-test');
      if (testId) return `[data-testid="${testId}"]`;
      const nameAttr = el.getAttribute('name');
      if (nameAttr) return `${tag}[name="${nameAttr}"]`;
      const ph = el.getAttribute('placeholder');
      if (ph) return `${tag}[placeholder="${ph}"]`;
      if (tag === 'input' && (el.getAttribute('type') || '').toLowerCase() === 'file') {
        return 'input[type="file"]';
      }
      const stableClasses = Array.from(el.classList).filter(
        (c) => !/^css-/.test(c) && !isGeneratedClass(c) && !/^Mui-/.test(c)
      );
      if (stableClasses.length > 0) {
        return `${tag}.${stableClasses.slice(0, 2).join('.')}`;
      }
      return tag;
    };

    const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

    const makeLocator = (info) => {
      const { role, name, groupLabel, labelText, placeholder, testId, stableId, stableCss, cellInfo, tag, section } = info;
      if (cellInfo && !name && !labelText && !placeholder && !testId) {
        const sub = tag === 'input' ? "locator('input')" : `getByRole('${role}')`;
        if (cellInfo.columnHeader) {
          return {
            locatorStrategy: 'table-column-header',
            locatorHint: `row.locator('td').nth(${cellInfo.colIndex}).${sub} /* column: ${cellInfo.columnHeader} */`,
          };
        }
        return {
          locatorStrategy: 'table-cell',
          locatorHint: `row.locator('td').nth(${cellInfo.colIndex}).${sub}`,
        };
      }
      if (groupLabel && name) {
        return {
          locatorStrategy: 'getByRole-in-group',
          locatorHint: `page.getByRole('group', { name: '${esc(groupLabel)}' }).getByRole('${role}', { name: '${esc(name)}' })`,
        };
      }
      if (role && name && role !== 'file') {
        const prefix = section === 'dialog' ? "page.getByRole('dialog')." : section === 'tooltip' ? "page.getByRole('tooltip')." : 'page.';
        return {
          locatorStrategy: 'getByRole',
          locatorHint: `${prefix}getByRole('${role}', { name: '${esc(name)}' })`,
        };
      }
      if (labelText) {
        return {
          locatorStrategy: 'getByLabel',
          locatorHint: `page.getByLabel('${esc(labelText)}')`,
        };
      }
      if (placeholder) {
        return {
          locatorStrategy: 'getByPlaceholder',
          locatorHint: `page.getByPlaceholder('${esc(placeholder)}')`,
        };
      }
      if (testId) {
        return {
          locatorStrategy: 'getByTestId',
          locatorHint: `page.getByTestId('${esc(testId)}')`,
        };
      }
      if (stableId) {
        return {
          locatorStrategy: 'css-id',
          locatorHint: `page.locator('#${esc(stableId)}')`,
        };
      }
      return {
        locatorStrategy: 'css',
        locatorHint: `page.locator('${esc(stableCss)}')`,
      };
    };

    let breadcrumbText = '';
    const bc = document.querySelector('p.bread-crumbs-header-txt, nav[aria-label*="breadcrumb" i], .MuiBreadcrumbs-root');
    if (bc && isVisible(bc)) breadcrumbText = clean(bc.innerText);

    const headings = [];
    for (const h of root.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')) {
      if (!isVisible(h)) continue;
      const text = clean(h.innerText);
      if (!text) continue;
      const tag = h.tagName.toLowerCase();
      const level = tag.startsWith('h') && tag.length === 2 ? Number(tag[1]) : Number(h.getAttribute('aria-level') || 2);
      headings.push({
        tag,
        level,
        role: 'heading',
        text,
        section: getSection(h),
        locatorHint: `page.getByRole('heading', { name: '${esc(text)}' })`,
      });
    }

    const tableHeaders = [];
    for (const th of root.querySelectorAll('th, [role="columnheader"]')) {
      if (!isVisible(th)) continue;
      const text = clean(th.innerText);
      const sortable =
        th.hasAttribute('aria-sort') ||
        !!th.querySelector('.MuiTableSortLabel-root, .MuiDataGrid-sortIcon') ||
        th.classList.contains('MuiDataGrid-columnHeader--sortable');
      const btn = th.querySelector('button');
      const btnName = btn ? getAccessibleName(btn) : '';
      tableHeaders.push({
        tag: th.tagName.toLowerCase(),
        role: 'columnheader',
        text,
        sortable,
        section: getSection(th),
        ...(btnName && !text ? { context: `Contains '${btnName}' button` } : {}),
        locatorHint: text
          ? `page.getByRole('columnheader', { name: '${esc(text)}' })`
          : btnName
            ? `page.getByRole('columnheader', { name: '${esc(btnName)}' })`
            : `page.getByRole('columnheader')`,
      });
    }

    const ctrlSel =
      'button, a[href], input, select, textarea, [role="button"], [role="link"], [role="combobox"], [role="textbox"], [role="searchbox"], [role="checkbox"], [role="radio"], [role="switch"], [role="spinbutton"], [role="tab"], [role="menuitem"]';
    const interactiveControls = [];
    const seenEls = new Set();
    let rowActionCount = 0;
    let rowActionSample = null;

    for (const el of root.querySelectorAll(ctrlSel)) {
      if (seenEls.has(el)) continue;
      const tp = (el.getAttribute('type') || '').toLowerCase();
      if (el.tagName === 'INPUT' && tp === 'hidden') continue;
      if (!isVisible(el, true)) continue;
      seenEls.add(el);
      if (el.tagName === 'DIV' && el.querySelector('input[role="combobox"]')) continue;

      const section = getSection(el);
      if (!scopeSel && (section === 'global_header' || section === 'sidebar')) continue;

      const tag = el.tagName.toLowerCase();
      const role = getRole(el);
      const name = getAccessibleName(el);
      const cellInfo = getTableCellInfo(el);
      const inDataRow = !!el.closest('tbody tr, .MuiDataGrid-row, [role="row"]:not(:has([role="columnheader"]))');

      if (inDataRow && role === 'button' && !name && !el.closest('table')?.querySelector('input, select')) {
        rowActionCount += 1;
        if (!rowActionSample) {
          rowActionSample = {
            tag,
            role,
            name: '',
            context: '',
            disabled: !!(el.disabled || el.getAttribute('aria-disabled') === 'true'),
            section,
            locatorStrategy: 'row-action',
            locatorHint: "page.getByRole('row').getByRole('button').last()",
          };
        }
        continue;
      }

      const labelEl = el.id ? document.querySelector(`label[for="${CSS.escape(el.id)}"]`) : null;
      const muiLabel = el.closest('.MuiFormControl-root')?.querySelector('label');
      const labelText = clean(labelEl?.innerText || muiLabel?.innerText || '');
      const nearestHeading = getNearestHeadingText(el);
      const placeholder = clean(el.getAttribute('placeholder'));
      const testId = el.getAttribute('data-testid') || el.getAttribute('data-test') || '';
      const stableId = !isGeneratedId(el.id) ? el.id : '';
      const groupLabel = getGroupLabel(el);
      const stableCss = buildStableCss(el);

      const isRequired =
        el.hasAttribute('required') ||
        el.getAttribute('aria-required') === 'true' ||
        /\*/.test(labelText) ||
        /\*/.test(nearestHeading) ||
        /\*/.test(name);

      let currentValue = '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        currentValue = el.value ?? '';
      } else if (role === 'combobox') {
        currentValue = clean(el.innerText);
      }

      const loc = makeLocator({
        role,
        name,
        groupLabel,
        labelText,
        placeholder,
        testId,
        stableId,
        stableCss,
        cellInfo,
        tag,
        section,
      });

      const entry = {
        tag,
        ...(tag === 'input' ? { inputType: tp || 'text' } : {}),
        role,
        name,
        ...(labelText && labelText !== name ? { labelText } : {}),
        ...(nearestHeading && nearestHeading !== name && nearestHeading !== labelText
          ? { nearestHeading }
          : {}),
        ...(placeholder ? { placeholder } : {}),
        ...(testId ? { testId } : {}),
        ...(stableId ? { stableId } : {}),
        ...(el.getAttribute('name') ? { nameAttr: el.getAttribute('name') } : {}),
        ...(groupLabel ? { groupLabel } : {}),
        ...(cellInfo
          ? {
              inTable: true,
              rowIndex: cellInfo.rowIndex,
              colIndex: cellInfo.colIndex,
              columnHeader: cellInfo.columnHeader,
              unlabelledCell: !name && !labelText && !placeholder,
            }
          : {}),
        ...(role === 'checkbox' || role === 'radio' || role === 'switch'
          ? { checked: !!(el.checked || el.getAttribute('aria-checked') === 'true') }
          : { value: currentValue }),
        required: isRequired,
        disabled: !!(el.disabled || el.getAttribute('aria-disabled') === 'true'),
        readOnly: !!(el.readOnly || el.getAttribute('aria-readonly') === 'true'),
        section,
        locatorStrategy: loc.locatorStrategy,
        locatorHint: loc.locatorHint,
      };
      interactiveControls.push(entry);
    }

    if (rowActionSample) {
      rowActionSample.context = `Row action menu trigger (1 per table row; ${rowActionCount} visible buttons)`;
      interactiveControls.push(rowActionSample);
    }

    const dateGroups = [];
    for (const grp of root.querySelectorAll('[role="group"]')) {
      if (!isVisible(grp)) continue;
      const spins = Array.from(grp.querySelectorAll('[role="spinbutton"]'));
      if (spins.length === 0) continue;
      const groupName = getGroupLabel(spins[0]) || clean(grp.getAttribute('aria-label')) || '';
      dateGroups.push({
        groupLabel: groupName,
        valueText: clean(grp.innerText),
        parts: spins.map((sp) => ({
          name: getAccessibleName(sp),
          value: sp.getAttribute('aria-valuenow') || clean(sp.innerText),
          locatorHint: groupName
            ? `page.getByRole('group', { name: '${esc(groupName)}' }).getByRole('spinbutton', { name: '${esc(getAccessibleName(sp))}' })`
            : `page.getByRole('spinbutton', { name: '${esc(getAccessibleName(sp))}' })`,
        })),
      });
    }

    const toasts = [];
    for (const t of document.querySelectorAll('[role="alert"], .Toastify__toast, .MuiSnackbar-root, .MuiAlert-root')) {
      if (!isVisible(t)) continue;
      const txt = clean(t.innerText);
      if (!txt) continue;
      const btns = Array.from(t.querySelectorAll('button')).filter((b) => isVisible(b)).map((b) => getAccessibleName(b));
      toasts.push({ text: txt, controls: btns });
    }

    return {
      found: true,
      hasMain: !!document.querySelector('main'),
      url: location.href,
      pageTitle: document.title,
      breadcrumbText,
      bodyTextLength: clean(root.innerText).length,
      headings,
      tableHeaders,
      interactiveControls,
      dateGroups,
      toasts,
    };
  }, scopeSelector);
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
      for (const el of document.querySelectorAll('[aria-invalid="true"], .Mui-error input, .Mui-error [role="combobox"]')) {
        const fc = el.closest('.MuiFormControl-root');
        const lbl = clean(fc?.querySelector('label')?.innerText || el.getAttribute('aria-label') || el.getAttribute('placeholder') || '');
        const msg = clean(fc?.querySelector('.MuiFormHelperText-root')?.innerText || '');
        if (lbl || msg) out.push({ field: lbl, message: msg });
      }
      return out;
    })
    .catch(() => []);

  return { toasts, inlineErrors, invalidFields };
}

async function readDropdownOptions(page, dom) {
  const dropdownResults = [];

  // Native <select> elements inside main
  const selectCount = await page.locator('main select').count().catch(() => 0);
  for (let i = 0; i < selectCount; i++) {
    const sel = page.locator('main select').nth(i);
    if (!(await sel.isVisible().catch(() => false))) continue;
    const opts = await sel.evaluate((el) => {
      const all = Array.from(el.options).map((o) => ({ text: (o.textContent || '').trim(), disabled: o.disabled }));
      return { total: all.length, first10: all.slice(0, 10), hasMore: all.length > 10 };
    });
    dropdownResults.push({
      kind: 'native-select',
      index: i,
      first10Options: opts.first10,
      totalOptions: opts.total,
      hasMoreThan10: opts.hasMore,
    });
  }

  // MUI comboboxes inside main (skip pagination rows-per-page combobox)
  const comboboxes = page.locator('main [role="combobox"]');
  const comboCount = await comboboxes.count().catch(() => 0);

  for (let i = 0; i < comboCount; i++) {
    const cb = comboboxes.nth(i);
    const visible = await cb.isVisible().catch(() => false);
    if (!visible) continue;

    const meta = await cb
      .evaluate((el) => {
        const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
        const isGen = (id) => !id || /^:r[0-9a-zA-Z]+:$/.test(id) || /^mui-\d+$/i.test(id);
        const disabled = !!(el.disabled || el.getAttribute('aria-disabled') === 'true');
        const ariaLabel = clean(el.getAttribute('aria-label'));
        const lbl = clean(el.closest('.MuiFormControl-root')?.querySelector('label')?.innerText || '');
        const ph = clean(el.getAttribute('placeholder'));
        const inPagination = !!el.closest('.MuiTablePagination-root, .MuiDataGrid-footerContainer');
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
          stableId: !isGen(el.id) ? el.id : '',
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
      // If it's an autocomplete input inside MuiAutocomplete, click the popup button if present, else click input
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
      const appeared = await listbox.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false);
      const dlg = page.getByRole('dialog').first();
      if (!appeared && (await dlg.isVisible({ timeout: 500 }).catch(() => false))) {
        const dlgText = (await dlg.innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
        dropdownResults.push({
          kind: meta.tag === 'input' ? 'autocomplete-combobox' : 'mui-select',
          name: meta.name,
          nearestHeading: meta.nearestHeading,
          stableId: meta.stableId,
          currentValue: meta.currentValue,
          first10Options: [],
          totalVisibleOptions: 0,
          hasMoreThan10: false,
          popupDialogOnOpen: dlgText,
        });
        const okBtn = dlg.getByRole('button', { name: /^(OK|Ok|Close|Cancel)$/i }).first();
        if (await okBtn.isVisible({ timeout: 500 }).catch(() => false)) {
          await okBtn.click();
          await dlg.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
        } else {
          await page.keyboard.press('Escape').catch(() => {});
        }
      } else if (appeared) {
        await page.waitForTimeout(350);
        const optData = await listbox.evaluate((lb) => {
          const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
          const opts = Array.from(lb.querySelectorAll('[role="option"]')).map((o) => ({
            text: clean(o.innerText),
            disabled: o.getAttribute('aria-disabled') === 'true',
          }));
          const scrollable = lb.scrollHeight > lb.clientHeight + 4;
          return {
            total: opts.length,
            first10: opts.slice(0, 10),
            hasMoreThan10: opts.length > 10 || (opts.length >= 10 && scrollable),
          };
        });
        dropdownResults.push({
          kind: meta.tag === 'input' ? 'autocomplete-combobox' : 'mui-select',
          name: meta.name,
          nearestHeading: meta.nearestHeading,
          stableId: meta.stableId,
          currentValue: meta.currentValue,
          first10Options: optData.first10,
          totalVisibleOptions: optData.total,
          hasMoreThan10: optData.hasMoreThan10,
        });
      } else {
        dropdownResults.push({
          kind: meta.tag === 'input' ? 'autocomplete-combobox' : 'mui-select',
          name: meta.name,
          nearestHeading: meta.nearestHeading,
          stableId: meta.stableId,
          currentValue: meta.currentValue,
          first10Options: [],
          totalVisibleOptions: 0,
          hasMoreThan10: false,
          note: 'Listbox did not open on click (may require typing to search)',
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
      // Ensure backdrop/popover closed
      const stillOpen = await page.getByRole('listbox').first().isVisible().catch(() => false);
      if (stillOpen) {
        await page.locator('main h1, main h6').first().click({ force: true }).catch(() => {});
        await page.waitForTimeout(200);
      }
    }
  }

  return dropdownResults;
}

async function inspectListPanels(page, initialDom) {
  const expandedPanels = {};
  const dialogs = [];
  const notes = [];
  const ctrlKey = (c) => `${c.role}|${c.name}|${c.placeholder || ''}|${c.stableId || ''}|${c.groupLabel || ''}`;
  const initialKeys = new Set(initialDom.interactiveControls.map(ctrlKey));

  // 1. Search filter panel
  const searchBtn = page.locator('main button').filter({ hasText: /^Search$/i }).first();
  if ((await searchBtn.count()) > 0 && (await searchBtn.isVisible().catch(() => false))) {
    await searchBtn.click();
    await waitForSettled(page, 400);
    const afterSearch = await captureDom(page, null);
    const newControls = afterSearch.interactiveControls.filter((c) => !initialKeys.has(ctrlKey(c)));
    const resetOrSearch = afterSearch.interactiveControls.filter((c) => /^(Reset|Search)$/i.test(c.name));
    const merged = [...newControls];
    for (const rc of resetOrSearch) {
      if (!merged.some((m) => ctrlKey(m) === ctrlKey(rc))) merged.push(rc);
    }
    if (merged.length > 0) {
      expandedPanels.searchFilterPanel = {
        trigger: "page.getByRole('button', { name: 'Search' }).first()",
        interactiveControls: merged,
      };
    }
    await page.keyboard.press('Escape').catch(() => {});
    await waitForSettled(page, 250);
  }

  // 2. Columns customizer panel
  const colsBtn = page.getByRole('button', { name: 'Columns' }).first();
  if (await colsBtn.isVisible().catch(() => false)) {
    await colsBtn.click();
    await waitForSettled(page, 400);
    const tooltipDom = await captureDom(page, '[role="tooltip"]');
    if (tooltipDom.found && tooltipDom.interactiveControls.length > 0) {
      expandedPanels.columnsPanel = {
        trigger: "page.getByRole('button', { name: 'Columns' })",
        interactiveControls: tooltipDom.interactiveControls,
      };
    }
    await page.keyboard.press('Escape').catch(() => {});
    await waitForSettled(page, 250);
  }

  // 3. Row action menu + Delete confirmation dialog (NEVER confirm!)
  const scroller = page.locator('.MuiDataGrid-virtualScroller').first();
  if (await scroller.count()) {
    await scroller.evaluate((el) => {
      el.scrollLeft = el.scrollWidth;
    }).catch(() => {});
  }
  const rowActionBtn = page
    .locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton), tbody tr, [role="row"]:has([role="gridcell"])')
    .first()
    .locator('button')
    .last();

  if ((await rowActionBtn.count()) > 0 && (await rowActionBtn.isVisible().catch(() => false))) {
    await rowActionBtn.scrollIntoViewIfNeeded().catch(() => {});
    await rowActionBtn.click();
    await page.waitForTimeout(400);
    const menuItems = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[role="menuitem"]'))
        .filter((el) => el.getClientRects().length > 0)
        .map((el) => {
          const name = (el.innerText || '').replace(/\s+/g, ' ').trim();
          return {
            tag: el.tagName.toLowerCase(),
            role: 'menuitem',
            name,
            locatorHint: `page.getByRole('menuitem', { name: '${name.replace(/'/g, "\\'")}' })`,
          };
        })
    );
    if (menuItems.length > 0) {
      expandedPanels.rowActionMenu = {
        trigger: 'Row action button in ACTION column',
        interactiveControls: menuItems,
      };
      const deleteItem = page.getByRole('menuitem', { name: /^Delete$/i }).first();
      if (await deleteItem.isVisible({ timeout: 400 }).catch(() => false)) {
        await deleteItem.click();
        await page.waitForTimeout(500);
        const dlg = page.getByRole('dialog').first();
        if (await dlg.isVisible({ timeout: 2500 }).catch(() => false)) {
          const dlgDom = await captureDom(page, '[role="dialog"]');
          const visibleText = await dlg
            .innerText()
            .then((t) => t.split(/\r?\n/).map((l) => l.trim()).filter(Boolean))
            .catch(() => []);
          dialogs.push({
            name: dlgDom.headings[0]?.text || visibleText[0] || 'Delete Confirmation',
            trigger: "page.getByRole('menuitem', { name: 'Delete' })",
            visibleText,
            interactiveControls: dlgDom.interactiveControls,
          });
          const noBtn = dlg.getByRole('button', { name: /^(No|Cancel|Close)$/i }).first();
          if (await noBtn.isVisible({ timeout: 800 }).catch(() => false)) {
            await noBtn.click();
          } else {
            await page.keyboard.press('Escape');
          }
          await dlg.waitFor({ state: 'hidden', timeout: 4000 }).catch(() => {});
        }
      } else {
        await page.keyboard.press('Escape').catch(() => {});
      }
    } else {
      await page.keyboard.press('Escape').catch(() => {});
    }
  } else {
    notes.push('No visible data row action button found on list screen.');
  }

  return { expandedPanels, dialogs, notes };
}

async function inspectConditionalAndExpandedFormControls(page, initialDom) {
  const conditionalObservations = {};
  const ctrlKey = (c) => `${c.role}|${c.name}|${c.placeholder || ''}|${c.stableId || ''}|${c.nearestHeading || ''}`;
  const initialKeys = new Set(initialDom.interactiveControls.map(ctrlKey));

  // Toggle "Is Flatted Discount" checkbox if present
  const flatDisc = page.getByRole('checkbox', { name: /Flatted Discount/i }).first();
  if ((await flatDisc.count()) > 0 && (await flatDisc.isVisible().catch(() => false))) {
    const wasChecked = await flatDisc.isChecked().catch(() => false);
    await flatDisc.click();
    await page.waitForTimeout(400);
    const afterToggle = await captureDom(page, null);
    const revealed = afterToggle.interactiveControls.filter((c) => !initialKeys.has(ctrlKey(c)));
    conditionalObservations.isFlattedDiscountToggle = {
      initialChecked: wasChecked,
      revealedControls: revealed,
    };
    // Restore checkbox
    await flatDisc.click().catch(() => {});
    await page.waitForTimeout(300);
  }

  // Click "expand all" button in item table if present
  const expandBtn = page.getByRole('button', { name: /^(expand all|collapse all)$/i }).first();
  if ((await expandBtn.count()) > 0 && (await expandBtn.isVisible().catch(() => false))) {
    const btnTextBefore = (await expandBtn.innerText().catch(() => '')).trim();
    await expandBtn.click();
    await page.waitForTimeout(500);
    const afterExpand = await captureDom(page, null);
    const revealed = afterExpand.interactiveControls.filter((c) => !initialKeys.has(ctrlKey(c)));
    conditionalObservations.expandAllToggle = {
      buttonLabelBefore: btnTextBefore,
      revealedControls: revealed,
    };
    await expandBtn.click().catch(() => {});
    await page.waitForTimeout(300);
  }

  return conditionalObservations;
}

async function testVendorDependentFields(page, screen, initialDom) {
  const vendorObservations = {};
  // Locate vendor / bill from / supplier combobox
  const vendorLocator = await page.evaluate(() => {
    const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
    const candidates = Array.from(document.querySelectorAll('main [role="combobox"]'));
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      const id = el.id || '';
      const ph = clean(el.getAttribute('placeholder'));
      const aria = clean(el.getAttribute('aria-label'));
      const lbl = clean(el.closest('.MuiFormControl-root')?.querySelector('label')?.innerText || '');
      let heading = '';
      let cur = el.closest('.MuiFormControl-root') || el;
      for (let d = 0; d < 4 && cur; d++) {
        const h = cur.querySelector('h6, h5, label');
        if (h && clean(h.innerText)) {
          heading = clean(h.innerText);
          break;
        }
        cur = cur.parentElement;
      }
      const combined = `${id} ${ph} ${aria} ${lbl} ${heading}`;
      if (/bill\s*from|supplier|vendor/i.test(combined)) {
        return {
          found: true,
          comboIndex: i,
          id,
          placeholder: ph,
          label: lbl || aria || heading,
        };
      }
    }
    return { found: false };
  });

  if (!vendorLocator.found) {
    return { tested: false, reason: 'No Bill From / Supplier / Vendor combobox detected on initial load.' };
  }

  const ctrlKey = (c) => `${c.role}|${c.name}|${c.placeholder || ''}|${c.stableId || ''}|${c.nearestHeading || ''}`;
  const initialKeys = new Set(initialDom.interactiveControls.map(ctrlKey));

  for (const vendorName of VENDORS) {
    // Reload clean Add screen before testing each vendor
    await navigateAndWait(page, screen.url);
    const obs = { vendorName, selected: false, dialogs: [], toasts: [], autoFilledFields: [], newControls: [], dependentDropdowns: [] };

    try {
      const cb = page.locator('main [role="combobox"]').nth(vendorLocator.comboIndex);

      await cb.scrollIntoViewIfNeeded().catch(() => {});
      await cb.click();
      const tagName = await cb.evaluate((el) => el.tagName.toLowerCase());
      if (tagName === 'input') {
        await cb.fill(vendorName);
      }

      const listbox = page.getByRole('listbox').first();
      const lbVisible = await listbox.waitFor({ state: 'visible', timeout: 5000 }).then(() => true).catch(() => false);
      if (!lbVisible) {
        obs.note = 'Options listbox did not open when searching vendor.';
        vendorObservations[vendorName] = obs;
        continue;
      }

      await page.waitForTimeout(500);
      const matchingOption = listbox
        .locator('[role="option"]:not([aria-disabled="true"])')
        .filter({ hasText: new RegExp(vendorName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') })
        .first();

      if ((await matchingOption.count()) === 0) {
        const availableSample = await listbox
          .locator('[role="option"]')
          .allInnerTexts()
          .then((arr) => arr.slice(0, 10))
          .catch(() => []);
        obs.note = `Vendor "${vendorName}" not found in dropdown options.`;
        obs.availableOptionsSample = availableSample;
        await page.keyboard.press('Escape').catch(() => {});
        vendorObservations[vendorName] = obs;
        continue;
      }

      await matchingOption.click();
      obs.selected = true;
      await page.waitForTimeout(800);

      // Dismiss info/confirmation OK dialog if shown (never confirm Delete/Convert)
      const dlg = page.getByRole('dialog').first();
      if (await dlg.isVisible({ timeout: 800 }).catch(() => false)) {
        const dlgText = (await dlg.innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
        obs.dialogs.push(dlgText);
        const okBtn = dlg.getByRole('button', { name: /^(OK|Ok)$/i }).first();
        if (await okBtn.isVisible({ timeout: 500 }).catch(() => false)) {
          await okBtn.click();
          await dlg.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
        } else {
          await page.keyboard.press('Escape').catch(() => {});
        }
      }

      await waitForSettled(page, 900);
      const afterDom = await captureDom(page, null);
      const feedback = await captureToastsAndErrors(page);
      obs.toasts = feedback.toasts;
      obs.newControls = afterDom.interactiveControls.filter((c) => !initialKeys.has(ctrlKey(c)));
      obs.newTableHeaders = afterDom.tableHeaders.filter(
        (th) => !initialDom.tableHeaders.some((ith) => ith.text === th.text)
      );
      obs.autoFilledFields = afterDom.interactiveControls
        .filter((c) => c.value && String(c.value).trim() !== '' && c.value !== '0' && c.value !== '1')
        .map((c) => ({
          name: c.name || c.nearestHeading || c.stableId,
          value: c.value,
          disabled: c.disabled,
        }));

      // Read dependent dropdowns after vendor selection (Currency, Account, Advance/Debit Note, Reference/PO, etc.)
      obs.dependentDropdowns = await readDropdownOptions(page, afterDom);
    } catch (err) {
      obs.error = err.message;
    }

    vendorObservations[vendorName] = obs;
  }

  return { tested: true, vendorField: vendorLocator, observations: vendorObservations };
}

async function captureOriginalValues(page) {
  return page.evaluate(() => {
    const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
    const values = [];
    const root = document.querySelector('main') || document.body;
    for (const el of root.querySelectorAll('input, textarea, select, [role="combobox"]')) {
      const tp = (el.getAttribute('type') || '').toLowerCase();
      if (tp === 'hidden' || tp === 'file') continue;
      if (el.tagName === 'DIV' && el.querySelector('input[role="combobox"]')) continue;
      const lbl = clean(el.closest('.MuiFormControl-root')?.querySelector('label')?.innerText || '');
      const ph = clean(el.getAttribute('placeholder'));
      const aria = clean(el.getAttribute('aria-label'));
      let heading = '';
      let cur = el.closest('.MuiFormControl-root') || el;
      for (let d = 0; d < 4 && cur; d++) {
        const h = cur.querySelector('h6, h5, label');
        if (h && clean(h.innerText)) {
          heading = clean(h.innerText);
          break;
        }
        cur = cur.parentElement;
      }
      const val =
        tp === 'checkbox' || tp === 'radio'
          ? !!(el.checked || el.getAttribute('aria-checked') === 'true')
          : el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT'
            ? el.value
            : clean(el.innerText);
      values.push({
        tag: el.tagName.toLowerCase(),
        id: el.id || '',
        label: lbl || aria || ph || heading || '(unlabelled)',
        value: val,
      });
    }
    return values;
  });
}

async function testEmptyOrClearedSave(page, screen) {
  const saveBtn = page.getByRole('button', { name: /^SAVE$/i }).first();
  if (!(await saveBtn.isVisible({ timeout: 3000 }).catch(() => false))) {
    return { tested: false, reason: 'SAVE button not visible' };
  }

  const clearedFields = [];
  if (screen.type === 'edit') {
    // Clear required fields (or fields whose heading/label contains '*') safely
    const requiredTargets = await page.evaluate(() => {
      const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
      const root = document.querySelector('main') || document.body;
      const targets = [];
      let idx = 0;
      for (const el of root.querySelectorAll('input:not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), textarea')) {
        if (el.disabled || el.readOnly) continue;
        const lbl = clean(el.closest('.MuiFormControl-root')?.querySelector('label')?.innerText || '');
        let heading = '';
        let cur = el.closest('.MuiFormControl-root') || el;
        for (let d = 0; d < 4 && cur; d++) {
          const h = cur.querySelector('h6, h5, label');
          if (h && clean(h.innerText)) {
            heading = clean(h.innerText);
            break;
          }
          cur = cur.parentElement;
        }
        const isReq =
          el.hasAttribute('required') ||
          el.getAttribute('aria-required') === 'true' ||
          /\*/.test(lbl) ||
          /\*/.test(heading);
        if (isReq) {
          el.setAttribute('data-extract-req-idx', String(idx));
          targets.push({ idx, label: lbl || heading || el.getAttribute('placeholder') || `input#${idx}`, prevValue: el.value });
          idx += 1;
        }
      }
      return targets;
    });

    for (const t of requiredTargets) {
      const loc = page.locator(`[data-extract-req-idx="${t.idx}"]`);
      try {
        const clearBtn = loc
          .locator('xpath=ancestor::*[contains(@class,"MuiAutocomplete-root")][1]')
          .locator('button.MuiAutocomplete-clearIndicator')
          .first();
        if (await clearBtn.isVisible({ timeout: 300 }).catch(() => false)) {
          await clearBtn.click();
        } else {
          await loc.click({ force: true });
          await loc.press('Control+A');
          await loc.press('Backspace');
        }
        clearedFields.push(t);
      } catch {
        // Ignore non-clearable field
      }
    }
  }

  const beforeUrl = page.url();
  await saveBtn.scrollIntoViewIfNeeded().catch(() => {});
  await saveBtn.click();
  await page.waitForTimeout(1500);
  await waitForSettled(page, 400);

  const afterUrl = page.url();
  const feedback = await captureToastsAndErrors(page);
  const navigatedAway = afterUrl !== beforeUrl;
  const successToast = feedback.toasts.some((t) => /success|created|updated|saved/i.test(t));

  return {
    tested: true,
    mode: screen.type === 'edit' ? 'cleared-required-fields' : 'empty-form',
    clearedFields,
    beforeUrl,
    afterUrl,
    navigatedAway,
    unexpectedSaveSuccess: screen.type === 'edit' && (navigatedAway || successToast),
    toasts: feedback.toasts,
    inlineErrors: feedback.inlineErrors,
    invalidFields: feedback.invalidFields,
  };
}

async function runInvalidInputProbes(page) {
  const probeInputs = [
    { input: 'abc', reason: 'letters' },
    { input: '-5', reason: 'negative sign' },
    { input: '!@#$%', reason: 'special chars' },
  ];

  const targets = await page.evaluate(() => {
    const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
    const isGen = (id) => !id || /^:r[0-9a-zA-Z]+:$/.test(id) || /^mui-\d+$/i.test(id);
    const root = document.querySelector('main') || document.body;
    const list = [];
    let idx = 0;

    for (const el of root.querySelectorAll('input:not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"])')) {
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden' || el.getClientRects().length === 0) continue;
      if (el.disabled || el.readOnly) continue;
      if (el.getAttribute('role') === 'combobox') continue;

      const td = el.closest('td');
      let colHeader = '';
      if (td) {
        const tr = td.closest('tr');
        const tbl = tr?.closest('table');
        const colIdx = tr ? Array.from(tr.children).indexOf(td) : -1;
        const ths = tbl ? Array.from(tbl.querySelectorAll('thead th')) : [];
        if (colIdx >= 0 && ths[colIdx]) colHeader = clean(ths[colIdx].innerText);
      }

      const lbl = clean(el.closest('.MuiFormControl-root')?.querySelector('label')?.innerText || '');
      const ph = clean(el.getAttribute('placeholder'));
      const aria = clean(el.getAttribute('aria-label'));
      let heading = '';
      let cur = el.closest('.MuiFormControl-root') || el;
      for (let d = 0; d < 4 && cur; d++) {
        const h = cur.querySelector('h6, h5, label');
        if (h && clean(h.innerText)) {
          heading = clean(h.innerText);
          break;
        }
        cur = cur.parentElement;
      }

      el.setAttribute('data-extract-probe-idx', String(idx));
      list.push({
        idx,
        declaredType: el.getAttribute('type') || 'text',
        label: colHeader ? `Table[${colHeader}]` : lbl || aria || ph || heading || `input#${idx}`,
        stableId: !isGen(el.id) ? el.id : '',
      });
      idx += 1;
    }
    return list;
  });

  const results = [];
  for (const t of targets) {
    const loc = page.locator(`[data-extract-probe-idx="${t.idx}"]`);
    const fieldResult = {
      label: t.label,
      declaredType: t.declaredType,
      stableId: t.stableId,
      probes: [],
    };
    for (const p of probeInputs) {
      try {
        await loc.scrollIntoViewIfNeeded().catch(() => {});
        await loc.click({ force: true });
        await loc.press('Control+A');
        await loc.press('Backspace');
        await loc.pressSequentially(p.input);
        await loc.blur();
        const acceptedValue = await loc.inputValue();
        const nativeInvalid = await loc.evaluate((el) => !el.checkValidity()).catch(() => false);
        fieldResult.probes.push({
          input: p.input,
          reason: p.reason,
          acceptedValue,
          nativeInvalid,
        });
      } catch (err) {
        fieldResult.probes.push({ input: p.input, reason: p.reason, error: err.message });
      }
    }
    results.push(fieldResult);
  }
  return results;
}

async function resolveFallbackEditOrView(page, screen, initialDom) {
  if (!screen.listUrl) return { usedFallback: false, dom: initialDom, targetUrl: screen.url };
  const looksEmpty =
    initialDom.bodyTextLength < 40 ||
    !initialDom.url.includes('/v2/#/') ||
    initialDom.toasts.some((t) => /not found|error|unauthorized/i.test(t.text));
  if (!looksEmpty) return { usedFallback: false, dom: initialDom, targetUrl: screen.url };

  const actionName = screen.type === 'edit' ? 'Edit' : 'View';
  await navigateAndWait(page, screen.listUrl);
  const scroller = page.locator('.MuiDataGrid-virtualScroller').first();
  if (await scroller.count()) {
    await scroller.evaluate((el) => {
      el.scrollLeft = el.scrollWidth;
    }).catch(() => {});
  }
  const firstActionBtn = page
    .locator('.MuiDataGrid-row:not(.MuiDataGrid-rowSkeleton), tbody tr, [role="row"]:has([role="gridcell"])')
    .first()
    .locator('button')
    .last();

  if ((await firstActionBtn.count()) > 0 && (await firstActionBtn.isVisible().catch(() => false))) {
    await firstActionBtn.click();
    const menuItem = page.getByRole('menuitem', { name: actionName, exact: true }).first();
    if (await menuItem.isVisible({ timeout: 2500 }).catch(() => false)) {
      await menuItem.click();
      await waitForSettled(page, 1000);
      const newDom = await captureDom(page, null);
      return {
        usedFallback: true,
        fallbackReason: `Initial URL (${screen.url}) rendered empty or error; opened first row "${actionName}" from ${screen.listUrl}`,
        dom: newDom,
        targetUrl: newDom.url,
      };
    }
  }
  return { usedFallback: false, dom: initialDom, targetUrl: screen.url };
}

async function main() {
  if (!fs.existsSync(AUTH_FILE)) {
    console.error(`Auth file not found: ${AUTH_FILE}`);
    console.error('Run "npx playwright test --project=setup --reporter=list" first.');
    process.exit(1);
  }

  fs.mkdirSync(JSON_DIR, { recursive: true });
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

  const headless = process.env.HEADLESS !== 'false';
  const browser = await chromium.launch({ headless });
  const context = await browser.newContext({
    storageState: AUTH_FILE,
    viewport: { width: 1920, height: 1080 },
  });
  const page = await context.newPage();

  // Verify auth session
  await navigateAndWait(page, BETA_ROOT_URL);
  const onLogin =
    page.url().includes('sso.accozen.co.in') ||
    (await page.getByRole('textbox', { name: 'Enter Username' }).isVisible({ timeout: 2000 }).catch(() => false));
  if (onLogin) {
    console.error('Saved auth state in .auth/user.json is expired or invalid.');
    console.error('Delete .auth/user.json and run "npx playwright test --project=setup --reporter=list".');
    await browser.close();
    process.exit(1);
  }

  const statusLines = [
    `Purchase Extraction Run — ${new Date().toISOString()}`,
    'id | screenName | status | controls | headings | tableHeaders | validation | notes',
    '-'.repeat(110),
  ];

  for (const screen of SCREENS) {
    console.log(`[${screen.id}] Extracting ${screen.screenName} (${screen.url})...`);
    const notes = [];
    try {
      await navigateAndWait(page, screen.url);
      let dom = await captureDom(page, null);
      let targetUrl = screen.url;

      if (screen.type === 'edit' || screen.type === 'view') {
        const fb = await resolveFallbackEditOrView(page, screen, dom);
        if (fb.usedFallback) {
          dom = fb.dom;
          targetUrl = fb.targetUrl;
          notes.push(fb.fallbackReason);
        }
      }

      // Take full-page screenshot of clean settled screen
      const screenshotPath = path.join(SCREENSHOT_DIR, `${screen.id}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });

      const result = {
        id: screen.id,
        screenName: screen.screenName,
        group: screen.group,
        type: screen.type,
        requestedUrl: screen.url,
        finalUrl: dom.url,
        verifiedBeta2:
          dom.url.includes('/v2/#/') &&
          !dom.url.includes('sso.accozen.co.in') &&
          dom.bodyTextLength > 20,
        extractedAt: new Date().toISOString(),
        pageTitle: dom.pageTitle,
        breadcrumbText: dom.breadcrumbText,
        headings: dom.headings,
        tableHeaders: dom.tableHeaders,
        interactiveControls: dom.interactiveControls,
        dateGroups: dom.dateGroups,
        toasts: dom.toasts,
        notes,
      };

      if (screen.type === 'list') {
        const listPanels = await inspectListPanels(page, dom);
        result.expandedPanels = listPanels.expandedPanels;
        result.dialogs = listPanels.dialogs;
        result.notes.push(...listPanels.notes);
      } else if (screen.type === 'view') {
        // Inspect Attachments tab if present (read-only; never click Delete or Convert)
        const attachTab = page.getByRole('tab', { name: /Attachments/i }).first();
        if (await attachTab.isVisible({ timeout: 500 }).catch(() => false)) {
          await attachTab.click();
          await waitForSettled(page, 400);
          const tabDom = await captureDom(page, null);
          result.attachmentsTabControls = tabDom.interactiveControls;
        }
      } else if (screen.type === 'add' || screen.type === 'edit') {
        if (screen.type === 'edit') {
          result.originalValues = await captureOriginalValues(page);
        }

        // Dropdown options (first 10)
        result.dropdowns = await readDropdownOptions(page, dom);

        // Conditional toggles (Is Flatted Discount, Expand All)
        result.conditionalObservations = await inspectConditionalAndExpandedFormControls(page, dom);

        // Vendor-driven dependent fields on Add screens
        if (screen.type === 'add') {
          result.vendorDependentObservations = await testVendorDependentFields(page, screen, dom);
          // Reload clean Add screen before empty SAVE validation
          await navigateAndWait(page, targetUrl);
        }

        // Empty SAVE (Add) or cleared-required SAVE (Edit)
        result.saveValidation = await testEmptyOrClearedSave(page, screen);
        if (result.saveValidation.unexpectedSaveSuccess) {
          notes.push('CRITICAL: Edit SAVE succeeded after clearing required fields! Restore from originalValues.');
        }

        // Reload clean form and run invalid-input text probe (do NOT click SAVE after probing)
        await navigateAndWait(page, targetUrl);
        result.inputProbes = await runInvalidInputProbes(page);
      }

      const jsonPath = path.join(JSON_DIR, `${screen.id}.json`);
      fs.writeFileSync(jsonPath, JSON.stringify(result, null, 2), 'utf8');

      const valSummary = result.saveValidation
        ? result.saveValidation.tested
          ? `errors=${result.saveValidation.inlineErrors.length},toasts=${result.saveValidation.toasts.length},nav=${result.saveValidation.navigatedAway}`
          : result.saveValidation.reason
        : 'n/a';

      const status = result.verifiedBeta2 ? 'PASS' : 'WARN';
      statusLines.push(
        `${screen.id} | ${screen.screenName} | ${status} | ${dom.interactiveControls.length} | ${dom.headings.length} | ${dom.tableHeaders.length} | ${valSummary} | ${notes.join('; ') || 'ok'}`
      );
      console.log(`[${screen.id}] Done (${status}) — ${dom.interactiveControls.length} controls`);
    } catch (err) {
      console.error(`[${screen.id}] ERROR: ${err.message}`);
      statusLines.push(`${screen.id} | ${screen.screenName} | FAIL | 0 | 0 | 0 | n/a | ${err.message.replace(/\s+/g, ' ')}`);
    }
  }

  fs.writeFileSync(STATUS_FILE, statusLines.join('\n') + '\n', 'utf8');
  console.log(`\nExtraction finished. Status written to ${STATUS_FILE}`);
  await browser.close();
}

main().catch((err) => {
  console.error('Fatal error in extract.js:', err);
  process.exit(1);
});
