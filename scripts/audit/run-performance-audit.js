const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const ROOT_DIR = path.resolve(__dirname, '../..');
const SCREENS_DIR = path.join(ROOT_DIR, 'docs', 'screens');
const AUTH_FILE = path.join(ROOT_DIR, '.auth', 'user.json');
const AUDIT_DIR = path.join(ROOT_DIR, 'audit');
const SCREENSHOTS_DIR = path.join(AUDIT_DIR, 'screenshots');
const TRACES_DIR = path.join(AUDIT_DIR, 'traces');
const CHECKPOINT_FILE = path.join(AUDIT_DIR, '.checkpoint.json');
const RAW_JSON_PATH = path.join(AUDIT_DIR, 'audit-raw-data.json');
const RAW_CSV_PATH = path.join(AUDIT_DIR, 'audit-raw-data.csv');
const TEMP_DIR = path.join(AUDIT_DIR, '.tmp');
const SESSION_NAME = 'perf-audit';

const BETA_ROOT_URL = process.env.BETA_ROOT_URL || 'https://lbscsv2react.accozen.co.in/v2/#/';
const SSO_URL = process.env.SSO_URL || 'https://sso.accozen.co.in/';
const APP_DASHBOARD_URL =
  process.env.APP_DASHBOARD_URL || 'https://lbscsv2react.accozen.co.in/public/admin/#/dashboard';

function resolvePlaywrightCliJs() {
  const candidates = [
    path.join(process.env.APPDATA || '', 'npm', 'node_modules', '@playwright', 'cli', 'playwright-cli.js'),
    path.join(ROOT_DIR, 'node_modules', '@playwright', 'cli', 'playwright-cli.js'),
  ];
  for (const c of candidates) {
    if (c && fs.existsSync(c)) return c;
  }
  return null;
}

const PLAYWRIGHT_CLI_JS = resolvePlaywrightCliJs();

function pwCli(args, { allowFail = false, timeout = 120000, _retryCount = 0 } = {}) {
  const fullArgs = [`-s=${SESSION_NAME}`, ...args];
  try {
    const out = PLAYWRIGHT_CLI_JS
      ? execFileSync(process.execPath, [PLAYWRIGHT_CLI_JS, ...fullArgs], {
          cwd: ROOT_DIR,
          encoding: 'utf8',
          timeout,
          maxBuffer: 25 * 1024 * 1024,
        })
      : execFileSync('playwright-cli.cmd', fullArgs, {
          cwd: ROOT_DIR,
          encoding: 'utf8',
          timeout,
          shell: true,
          maxBuffer: 25 * 1024 * 1024,
        });
    return (out || '').trim();
  } catch (err) {
    const msg = ((err.stdout || '') + '\n' + (err.stderr || '')).trim() || err.message;
    if (_retryCount < 2 && args[0] !== 'dialog-accept' && /blocked by an open/i.test(msg)) {
      pwCli(['dialog-accept'], { allowFail: true, _retryCount: _retryCount + 1 });
      return pwCli(args, { allowFail, timeout, _retryCount: _retryCount + 1 });
    }
    if (_retryCount < 2 && /Execution context was destroyed/i.test(msg)) {
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1500);
      return pwCli(args, { allowFail, timeout, _retryCount: _retryCount + 1 });
    }
    if (allowFail) {
      return msg;
    }
    throw new Error(`playwright-cli ${args[0]} failed: ${msg}`);
  }
}

function parseScreenUrls() {
  const files = fs.readdirSync(SCREENS_DIR).filter((f) => f.endsWith('.txt')).sort();
  const entries = [];
  const seen = new Set();
  for (const file of files) {
    const moduleName = path.basename(file, '.txt').replace(/_/g, ' ');
    const lines = fs.readFileSync(path.join(SCREENS_DIR, file), 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^(.*?)\s*-?\s*(https?:\/\/\S+)\s*$/);
      if (!m) continue;
      const screenName = m[1].replace(/\s*-\s*$/, '').trim();
      const url = m[2].trim();
      if (seen.has(url)) continue;
      seen.add(url);
      const idx = entries.length + 1;
      const screenId = `screen-${String(idx).padStart(2, '0')}`;
      entries.push({ index: idx, screenId, module: moduleName, screenName, url });
    }
  }
  return entries;
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

function writeHelperScript(name, code) {
  fs.mkdirSync(TEMP_DIR, { recursive: true });
  const p = path.join(TEMP_DIR, name);
  fs.writeFileSync(p, code, 'utf8');
  return p;
}

function ensureAuthenticated() {
  const loginScriptPath = writeHelperScript(
    'ensure-auth.js',
    `async page => {
  const betaRoot = ${JSON.stringify(BETA_ROOT_URL)};
  const ssoUrl = ${JSON.stringify(SSO_URL)};
  const dashUrl = ${JSON.stringify(APP_DASHBOARD_URL)};
  const username = ${JSON.stringify(process.env.LOGIN_USERNAME || '')};
  const password = ${JSON.stringify(process.env.LOGIN_PASSWORD || '')};

  await page.goto(betaRoot, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const url = page.url();
  const hasLoginBox = await page.getByRole('textbox', { name: 'Enter Username' }).isVisible({ timeout: 2000 }).catch(() => false);
  if (!url.includes('sso.accozen.co.in') && !hasLoginBox && url.includes('/v2/#/')) {
    return { authenticated: true, reLoggedIn: false, url };
  }
  if (!username || !password) {
    throw new Error('Session expired and LOGIN_USERNAME/LOGIN_PASSWORD missing in .env');
  }
  await page.goto(ssoUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.getByRole('textbox', { name: 'Enter Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Enter Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Open App' }).waitFor({ state: 'visible', timeout: 30000 });
  await page.getByRole('button', { name: 'Open App' }).click();
  await page.goto(dashUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
  const betaBtn = page.getByRole('button', { name: 'Switch to Beta 2.0 Version' });
  if (await betaBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await betaBtn.click();
    await page.waitForURL('**/v2/#/**', { timeout: 20000 });
  }
  return { authenticated: true, reLoggedIn: true, url: page.url() };
}`
  );

  const out = pwCli(['--raw', 'run-code', `--filename=${loginScriptPath}`], { timeout: 120000 });
  const parsed = safeJsonParse(out);
  if (parsed && parsed.reLoggedIn) {
    fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
    pwCli(['state-save', AUTH_FILE]);
  }
}

function coldLoadUrl(url) {
  const navScriptPath = writeHelperScript(
    'cold-load.js',
    `async page => {
  const targetUrl = ${JSON.stringify(url)};
  const autoAcceptDialog = (dialog) => dialog.accept().catch(() => {});
  page.on('dialog', autoAcceptDialog);

  await page.evaluate(() => {
    window.onbeforeunload = null;
  }).catch(() => {});
  await page.goto('about:blank', { waitUntil: 'load' }).catch(() => {});

  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.clearBrowserCache');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });

  const responses = [];
  const failed = [];
  const onResp = (res) => {
    try {
      const req = res.request();
      const headers = res.headers();
      responses.push({
        url: res.url(),
        status: res.status(),
        resourceType: req.resourceType(),
        method: req.method(),
        cacheControl: headers['cache-control'] || '',
        contentEncoding: headers['content-encoding'] || '',
        contentType: headers['content-type'] || ''
      });
    } catch {}
  };
  const onFail = (req) => {
    try {
      failed.push({
        url: req.url(),
        resourceType: req.resourceType(),
        method: req.method(),
        errorText: req.failure() ? req.failure().errorText : 'failed'
      });
    } catch {}
  };

  page.on('response', onResp);
  page.on('requestfailed', onFail);

  let navError = null;
  let networkIdleTimedOut = false;
  try {
    await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 45000 });
  } catch (e) {
    if (String(e.message || '').toLowerCase().includes('timeout')) {
      networkIdleTimedOut = true;
    } else {
      navError = String(e.message || e);
    }
  }
  await page.waitForTimeout(800);
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});

  page.off('response', onResp);
  page.off('requestfailed', onFail);
  page.off('dialog', autoAcceptDialog);
  await cdp.detach().catch(() => {});

  await page.evaluate((payload) => {
    window.__auditNet = payload;
  }, { responses, failed });

  const finalUrl = page.url();
  const needsLogin = finalUrl.includes('sso.accozen.co.in') ||
    (await page.getByRole('textbox', { name: 'Enter Username' }).isVisible({ timeout: 500 }).catch(() => false));

  return { finalUrl, needsLogin, navError, networkIdleTimedOut };
}`
  );
  const raw = pwCli(['--raw', 'run-code', `--filename=${navScriptPath}`], { timeout: 90000 });
  return safeJsonParse(raw) || { finalUrl: '', needsLogin: false, navError: raw, networkIdleTimedOut: false };
}

function evalPerfAndResources() {
  const expr = `() => {
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const paints = performance.getEntriesByType('paint') || [];
    const fcpEntry = paints.find(p => p.name === 'first-contentful-paint');
    const resources = performance.getEntriesByType('resource') || [];
    const net = window.__auditNet || { responses: [], failed: [] };
    const respMap = new Map();
    for (const r of net.responses || []) {
      if (!respMap.has(r.url)) respMap.set(r.url, r);
    }
    const maxResEnd = resources.reduce((m, r) => Math.max(m, r.responseEnd || 0), 0);
    const ttfbMs = nav.responseStart && nav.requestStart ? Math.round((nav.responseStart - nav.requestStart) * 100) / 100 : Math.round((nav.responseStart || 0) * 100) / 100;
    const domContentLoadedMs = Math.round((nav.domContentLoadedEventEnd || 0) * 100) / 100;
    const loadEventEndMs = Math.round((nav.loadEventEnd || 0) * 100) / 100;
    const fcpMs = fcpEntry ? Math.round(fcpEntry.startTime * 100) / 100 : null;
    const effectiveFullLoadMs = Math.round(Math.max(loadEventEndMs, maxResEnd) * 100) / 100;
    const docTransferSize = nav.transferSize || 0;
    const mappedResources = resources.map(r => {
      const meta = respMap.get(r.name) || {};
      return {
        name: r.name,
        initiatorType: r.initiatorType || meta.resourceType || 'other',
        durationMs: Math.round((r.duration || 0) * 100) / 100,
        startTimeMs: Math.round((r.startTime || 0) * 100) / 100,
        responseEndMs: Math.round((r.responseEnd || 0) * 100) / 100,
        transferSize: r.transferSize || 0,
        encodedBodySize: r.encodedBodySize || 0,
        decodedBodySize: r.decodedBodySize || 0,
        responseStatus: r.responseStatus || meta.status || 0,
        renderBlockingStatus: r.renderBlockingStatus || '',
        cacheControl: meta.cacheControl || '',
        contentEncoding: meta.contentEncoding || '',
        contentType: meta.contentType || ''
      };
    });
    const docMeta = respMap.get(nav.name) || {};
    const totalResourceTransfer = mappedResources.reduce((s, r) => s + (r.transferSize || 0), 0);
    return {
      navigation: {
        url: nav.name || location.href,
        ttfbMs,
        domContentLoadedMs,
        loadEventEndMs,
        fcpMs,
        effectiveFullLoadMs,
        docTransferSize,
        docCacheControl: docMeta.cacheControl || '',
        docContentEncoding: docMeta.contentEncoding || '',
        docStatus: docMeta.status || nav.responseStatus || 200,
        totalPageWeightBytes: docTransferSize + totalResourceTransfer,
        totalPageWeightKB: Math.round(((docTransferSize + totalResourceTransfer) / 1024) * 100) / 100,
        resourceCount: mappedResources.length
      },
      resources: mappedResources,
      failedRequests: net.failed || [],
      httpResponses: net.responses || []
    };
  }`;
  const raw = pwCli(['--raw', 'eval', expr.replace(/\s+/g, ' ')], { timeout: 60000 });
  return safeJsonParse(raw);
}

function evalDomSignals() {
  const expr = `() => {
    const innerWidth = window.innerWidth;
    const scrollWidth = document.documentElement.scrollWidth;
    const horizontalOverflow = scrollWidth > innerWidth;
    const imgs = Array.from(document.querySelectorAll('img'));
    const brokenImages = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src') || '(no src)');
    const missingAltImages = imgs.filter(i => !i.hasAttribute('alt')).map(i => i.getAttribute('src') || '(no src)');
    const interactives = Array.from(document.querySelectorAll('button, a[href], [role="button"], input[type="button"], input[type="submit"]'));
    const smallTargets = [];
    for (const el of interactives) {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || rect.width === 0 || rect.height === 0) continue;
      if (rect.width < 36 || rect.height < 36) {
        const label = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || el.tagName).trim().replace(/\\s+/g, ' ').slice(0, 60);
        smallTargets.push({ tag: el.tagName.toLowerCase(), label, width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    }
    const title = (document.title || '').trim();
    const h1s = Array.from(document.querySelectorAll('h1'));
    const blockingScripts = Array.from(document.querySelectorAll('head script[src]')).filter(s => !s.async && !s.defer && s.type !== 'module').map(s => s.src);
    const blockingStylesheets = Array.from(document.querySelectorAll('head link[rel="stylesheet"]')).filter(l => !l.media || l.media === 'all' || l.media === 'screen').map(l => l.href);
    return {
      innerWidth,
      scrollWidth,
      horizontalOverflow,
      totalImages: imgs.length,
      brokenImagesCount: brokenImages.length,
      brokenImages: brokenImages.slice(0, 20),
      missingAltCount: missingAltImages.length,
      smallTargetsCount: smallTargets.length,
      smallTargetsSample: smallTargets.slice(0, 15),
      missingTitle: title.length === 0,
      title,
      missingH1: h1s.length === 0,
      h1Text: h1s[0] ? h1s[0].innerText.trim().slice(0, 100) : '',
      blockingHeadScripts: blockingScripts,
      blockingHeadStylesheets: blockingStylesheets
    };
  }`;
  const raw = pwCli(['--raw', 'eval', expr.replace(/\s+/g, ' ')], { timeout: 60000 });
  return safeJsonParse(raw);
}

function safeJsonParse(text) {
  if (!text) return null;
  const trimmed = String(text).trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function evaluateIssues(entry, perf, dom) {
  const issues = [];
  const nav = perf.navigation;
  const resources = perf.resources || [];

  // 1. Slow Backend / API Latency
  if (nav.ttfbMs > 800) {
    issues.push({
      severity: nav.ttfbMs > 2000 ? 'Critical' : 'High',
      category: 'Slow Backend / API Latency',
      screenId: entry.screenId,
      url: entry.url,
      asset: nav.url,
      measured: `${nav.ttfbMs} ms TTFB`,
      target: '<= 800 ms',
    });
  }
  for (const r of resources) {
    if ((r.initiatorType === 'fetch' || r.initiatorType === 'xmlhttprequest') && r.durationMs > 500) {
      issues.push({
        severity: r.durationMs > 1500 ? 'Critical' : 'High',
        category: 'Slow Backend / API Latency',
        screenId: entry.screenId,
        url: entry.url,
        asset: r.name,
        measured: `${r.durationMs} ms`,
        target: '<= 500 ms',
      });
    }
  }

  // 2. Slow Page Rendering
  if (nav.fcpMs !== null && nav.fcpMs > 1800) {
    issues.push({
      severity: 'High',
      category: 'Slow Page Rendering',
      screenId: entry.screenId,
      url: entry.url,
      asset: 'First Contentful Paint (FCP)',
      measured: `${nav.fcpMs} ms`,
      target: '<= 1800 ms',
    });
  }
  if (nav.effectiveFullLoadMs > 3000) {
    issues.push({
      severity: nav.effectiveFullLoadMs > 6000 ? 'Critical' : 'High',
      category: 'Slow Page Rendering',
      screenId: entry.screenId,
      url: entry.url,
      asset: 'Effective Full Load (networkidle)',
      measured: `${nav.effectiveFullLoadMs} ms (onload: ${nav.loadEventEndMs} ms)`,
      target: '<= 3000 ms',
    });
  }

  // 3. Heavy or Unoptimized Assets
  for (const r of resources) {
    const isStaticAsset = ['script', 'link', 'css', 'img', 'font'].includes(r.initiatorType) || /\.(js|css|png|jpe?g|webp|svg|woff2?)(\?|$)/i.test(r.name);
    const isCompressibleText = /\.(js|css|svg|json)(\?|$)/i.test(r.name) || /(javascript|text\/css|json|svg)/i.test(r.contentType || '');

    if (r.transferSize > 500 * 1024) {
      const kb = (r.transferSize / 1024).toFixed(1);
      issues.push({
        severity: r.transferSize > 1500 * 1024 ? 'Critical' : 'High',
        category: 'Heavy or Unoptimized Assets',
        screenId: entry.screenId,
        url: entry.url,
        asset: r.name,
        measured: `${kb} KB transferSize`,
        target: '<= 500 KB',
      });
    }
    if (isCompressibleText && r.encodedBodySize > 1024 && !/(gzip|br|zstd)/i.test(r.contentEncoding || '')) {
      const kb = (r.encodedBodySize / 1024).toFixed(1);
      issues.push({
        severity: r.encodedBodySize > 100 * 1024 ? 'High' : 'Medium',
        category: 'Heavy or Unoptimized Assets',
        screenId: entry.screenId,
        url: entry.url,
        asset: r.name,
        measured: `Uncompressed (${kb} KB, Content-Encoding: ${r.contentEncoding || 'none'})`,
        target: 'gzip or br compression',
      });
    }
    if (isStaticAsset && (!r.cacheControl || /(no-store|no-cache|max-age=0)/i.test(r.cacheControl))) {
      issues.push({
        severity: 'Medium',
        category: 'Heavy or Unoptimized Assets',
        screenId: entry.screenId,
        url: entry.url,
        asset: r.name,
        measured: `Cache-Control: ${r.cacheControl || 'missing'}`,
        target: 'Immutable / max-age >= 86400',
      });
    }
  }

  // 4. Render-Blocking Resources
  const blockingSeen = new Set();
  for (const r of resources) {
    if (r.renderBlockingStatus === 'blocking') {
      blockingSeen.add(r.name);
      issues.push({
        severity: 'Medium',
        category: 'Render-Blocking Resources',
        screenId: entry.screenId,
        url: entry.url,
        asset: r.name,
        measured: `renderBlockingStatus=blocking (${r.durationMs} ms)`,
        target: 'Non-blocking (defer/async/inline critical)',
      });
    }
  }
  for (const s of dom.blockingHeadScripts || []) {
    if (!blockingSeen.has(s)) {
      issues.push({
        severity: 'Medium',
        category: 'Render-Blocking Resources',
        screenId: entry.screenId,
        url: entry.url,
        asset: s,
        measured: 'Synchronous <script> in <head>',
        target: 'defer / async / type="module"',
      });
    }
  }
  for (const c of dom.blockingHeadStylesheets || []) {
    if (!blockingSeen.has(c)) {
      issues.push({
        severity: 'Medium',
        category: 'Render-Blocking Resources',
        screenId: entry.screenId,
        url: entry.url,
        asset: c,
        measured: 'Render-blocking stylesheet in <head>',
        target: 'Critical CSS / preload',
      });
    }
  }

  // 5. Failed or Erroring Requests
  const failedUrls = new Set();
  for (const r of perf.httpResponses || []) {
    if (r.status >= 400) {
      failedUrls.add(`${r.status}:${r.url}`);
      issues.push({
        severity: 'Critical',
        category: 'Failed or Erroring Requests',
        screenId: entry.screenId,
        url: entry.url,
        asset: r.url,
        measured: `HTTP ${r.status}`,
        target: 'HTTP < 400',
      });
    }
  }
  for (const f of perf.failedRequests || []) {
    if (!failedUrls.has(`fail:${f.url}`)) {
      issues.push({
        severity: 'Critical',
        category: 'Failed or Erroring Requests',
        screenId: entry.screenId,
        url: entry.url,
        asset: f.url,
        measured: `Request failed (${f.errorText})`,
        target: 'HTTP 200',
      });
    }
  }

  return issues;
}

function toCsvValue(v) {
  const s = v === null || v === undefined ? '' : String(v);
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function writeCsv(pages) {
  const headers = [
    'rank',
    'screen_id',
    'module',
    'screen_name',
    'url',
    'ttfb_ms',
    'fcp_ms',
    'dom_content_loaded_ms',
    'load_event_end_ms',
    'effective_full_load_ms',
    'total_page_weight_kb',
    'resource_count',
    'issue_count',
    'critical_issues',
    'high_issues',
    'medium_issues',
    'horizontal_overflow',
    'scroll_width',
    'inner_width',
    'broken_images_count',
    'missing_alt_count',
    'small_targets_count',
    'missing_title',
    'missing_h1',
    'viewport_screenshot',
    'full_screenshot',
    'trace_file',
  ];
  const lines = [headers.join(',')];
  pages.forEach((p, idx) => {
    const counts = p.issues.reduce(
      (acc, i) => {
        acc[i.severity] = (acc[i.severity] || 0) + 1;
        return acc;
      },
      { Critical: 0, High: 0, Medium: 0 }
    );
    const row = [
      idx + 1,
      p.screenId,
      p.module,
      p.screenName,
      p.url,
      p.navigation.ttfbMs,
      p.navigation.fcpMs ?? '',
      p.navigation.domContentLoadedMs,
      p.navigation.loadEventEndMs,
      p.navigation.effectiveFullLoadMs,
      p.navigation.totalPageWeightKB,
      p.navigation.resourceCount,
      p.issues.length,
      counts.Critical,
      counts.High,
      counts.Medium,
      p.dom.horizontalOverflow,
      p.dom.scrollWidth,
      p.dom.innerWidth,
      p.dom.brokenImagesCount,
      p.dom.missingAltCount,
      p.dom.smallTargetsCount,
      p.dom.missingTitle,
      p.dom.missingH1,
      p.viewportScreenshot,
      p.fullScreenshot,
      p.traceFile || '',
    ];
    lines.push(row.map(toCsvValue).join(','));
  });
  fs.writeFileSync(RAW_CSV_PATH, lines.join('\n'), 'utf8');
}

function captureTracesForTop5(sortedPages) {
  const cliTraceDir = path.join(ROOT_DIR, '.playwright-cli', 'traces');
  const top5 = sortedPages.slice(0, 5);
  for (let i = 0; i < top5.length; i++) {
    const p = top5[i];
    const rankStr = `rank-${String(i + 1).padStart(2, '0')}`;
    const zipName = `${rankStr}-${p.screenId}-${slugify(p.screenName)}.zip`;
    const zipPath = path.join(TRACES_DIR, zipName);
    console.log(`[TRACE ${i + 1}/5] Capturing trace for ${p.screenId} (${p.navigation.effectiveFullLoadMs} ms): ${p.url}`);

    if (fs.existsSync(cliTraceDir)) {
      fs.rmSync(cliTraceDir, { recursive: true, force: true });
    }
    pwCli(['tracing-start']);
    coldLoadUrl(p.url);
    const stopOut = pwCli(['tracing-stop'], { allowFail: true });

    let traceSourceDir = cliTraceDir;
    const matchPath = stopOut.match(/([^\s"']+\.playwright-cli[\\/]+traces[^\s"']*)/i);
    if (matchPath && fs.existsSync(matchPath[1])) {
      traceSourceDir = fs.statSync(matchPath[1]).isDirectory() ? matchPath[1] : path.dirname(matchPath[1]);
    }

    if (fs.existsSync(traceSourceDir)) {
      const pyZip = `import os, zipfile; z=zipfile.ZipFile(${JSON.stringify(zipPath)}, 'w', zipfile.ZIP_DEFLATED);\n` +
        `for root, _, files in os.walk(${JSON.stringify(traceSourceDir)}):\n` +
        `  for f in files:\n` +
        `    fp = os.path.join(root, f); z.write(fp, os.path.relpath(fp, ${JSON.stringify(traceSourceDir)}))\n` +
        `z.close()`;
      execFileSync('python', ['-c', pyZip], { cwd: ROOT_DIR, stdio: 'inherit' });
      p.traceFile = `audit/traces/${zipName}`;
    } else {
      console.warn(`[WARN] Trace folder not found for ${p.screenId}. tracing-stop output: ${stopOut}`);
    }
  }
}

function main() {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  fs.mkdirSync(TRACES_DIR, { recursive: true });
  fs.mkdirSync(TEMP_DIR, { recursive: true });

  const screens = parseScreenUrls();
  console.log(`Discovered ${screens.length} unique URLs from docs/screens/.`);

  let resultsByUrl = new Map();
  if (fs.existsSync(CHECKPOINT_FILE)) {
    try {
      const prev = JSON.parse(fs.readFileSync(CHECKPOINT_FILE, 'utf8'));
      for (const item of prev.pages || []) resultsByUrl.set(item.url, item);
      console.log(`Resuming from checkpoint: ${resultsByUrl.size}/${screens.length} screens already captured.`);
    } catch {}
  }

  pwCli(['close'], { allowFail: true });
  pwCli(['open', 'about:blank']);
  pwCli(['resize', '1440', '900']);
  if (fs.existsSync(AUTH_FILE)) {
    pwCli(['state-load', AUTH_FILE]);
  }
  ensureAuthenticated();

  try {
    for (const entry of screens) {
      if (resultsByUrl.has(entry.url)) {
        console.log(`[SKIP ${entry.index}/${screens.length}] ${entry.screenId} (${entry.screenName}) already in checkpoint.`);
        continue;
      }

      console.log(`[${String(entry.index).padStart(2, '0')}/${screens.length}] Benchmarking ${entry.screenName} -> ${entry.url}`);
      let navState = coldLoadUrl(entry.url);
      if (navState.needsLogin) {
        console.log(`  Session expired on ${entry.screenId}; re-authenticating...`);
        ensureAuthenticated();
        navState = coldLoadUrl(entry.url);
      }

      const perf = evalPerfAndResources();
      const dom = evalDomSignals();
      if (!perf || !dom) {
        throw new Error(`Failed to evaluate performance or DOM metrics on ${entry.url}`);
      }

      const viewportRel = `audit/screenshots/${entry.screenId}-viewport.png`;
      const fullRel = `audit/screenshots/${entry.screenId}-full.png`;
      pwCli(['screenshot', `--filename=${path.join(ROOT_DIR, viewportRel)}`]);
      pwCli(['screenshot', '--full-page', `--filename=${path.join(ROOT_DIR, fullRel)}`]);

      const issues = evaluateIssues(entry, perf, dom);
      const record = {
        ...entry,
        finalUrl: navState.finalUrl,
        networkIdleTimedOut: navState.networkIdleTimedOut,
        navError: navState.navError,
        navigation: perf.navigation,
        resources: perf.resources,
        failedRequests: perf.failedRequests,
        dom,
        issues,
        viewportScreenshot: viewportRel,
        fullScreenshot: fullRel,
        traceFile: '',
      };

      resultsByUrl.set(entry.url, record);
      fs.writeFileSync(
        CHECKPOINT_FILE,
        JSON.stringify({ updatedAt: new Date().toISOString(), pages: Array.from(resultsByUrl.values()) }, null, 2),
        'utf8'
      );
      console.log(
        `  -> TTFB=${perf.navigation.ttfbMs}ms | FCP=${perf.navigation.fcpMs ?? 'N/A'}ms | FullLoad=${perf.navigation.effectiveFullLoadMs}ms | Weight=${perf.navigation.totalPageWeightKB}KB | Issues=${issues.length}`
      );
    }

    const sortedPages = Array.from(resultsByUrl.values()).sort(
      (a, b) => (b.navigation.effectiveFullLoadMs || 0) - (a.navigation.effectiveFullLoadMs || 0)
    );

    captureTracesForTop5(sortedPages);

    const payload = {
      generatedAt: new Date().toISOString(),
      viewport: '1440x900',
      cacheMode: 'cold-cache (CDP Network.clearBrowserCache + setCacheDisabled)',
      totalUrls: sortedPages.length,
      pages: sortedPages,
    };
    fs.writeFileSync(RAW_JSON_PATH, JSON.stringify(payload, null, 2), 'utf8');
    writeCsv(sortedPages);
    if (fs.existsSync(CHECKPOINT_FILE)) fs.unlinkSync(CHECKPOINT_FILE);
    console.log(`\nAudit data saved:\n  JSON: ${RAW_JSON_PATH}\n  CSV:  ${RAW_CSV_PATH}`);
  } finally {
    pwCli(['close'], { allowFail: true });
    if (fs.existsSync(TEMP_DIR)) fs.rmSync(TEMP_DIR, { recursive: true, force: true });
  }
}

main();
