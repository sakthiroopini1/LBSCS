/**
 * Builds Known-Bugs.xlsx from the Playwright JSON report.
 *
 *   Category = "Confirmed Bugs"      -> test carries a `system-bug` annotation (or [SYSTEM BUG] text)
 *   Category = "Failures to Triage"  -> test failed/timed out with no bug annotation
 *
 * Usage: node scripts/export-bugs.js [input.json] [output.xlsx]
 */
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const root = path.resolve(__dirname, '..');
const input = path.resolve(root, process.argv[2] || 'test-results/full-run.json');
const output = path.resolve(root, process.argv[3] || 'Known-Bugs.xlsx');

if (!fs.existsSync(input)) {
  console.error(`JSON report not found: ${input}\nRun: npm run test:all:json`);
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(input, 'utf8'));
const stripAnsi = (s) => String(s || '').replace(/\u001b\[[0-9;]*m/g, '');
const clean = (s) => stripAnsi(s).replace(/\s+/g, ' ').trim();
const pretty = (s) =>
  s.replace(/\.(spec)\.(js|ts)$/i, '').replace(/^\d+[-_]/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

function moduleAndScreen(file) {
  const parts = file.replace(/\\/g, '/').split('/').filter((p) => p !== 'tests');
  const module = parts.length > 1 ? pretty(parts[0]) : 'General';
  // for sub-folders (e.g. purchase/purchase-order/po-add) use folder + file
  const screenParts = parts.slice(1).map(pretty);
  return { module, screen: screenParts.join(' / ') || pretty(parts[0]) };
}

const rows = [];
const seen = new Set();

function parseTestTitle(title) {
  const t = clean(title);
  // Match leading IDs like "ACC_ADD_001 @negative: ...", "[INV-TRN-02] ...", "SE_ADD_011: ...", "SI-06, SI-12 & SI-34: ...", "XM-01.2 ..."
  const m = t.match(/^(\[?[A-Z]{2,6}[-_][A-Z0-9_-]+(?:\.\d+)?(?:\s*(?:,|&|to)\s*[A-Z]{2,6}[-_][A-Z0-9_-]+)*\]?)(?:\s+@(?:positive|negative|edge))?\s*:?\s*(.*)$/i);
  let id = t;
  let name = t;
  if (m && m[2]) {
    id = m[1].replace(/^\[|\]$/g, '');
    name = m[2];
  }
  name = name
    .replace(/\s*\[(Functional|Negative|Integration|UI|Calculation|Known Defect)\]\s*/gi, ' ')
    .replace(/\s*\((System Bug|Known Bug|known defect|UI\/A11y Defects)\)\s*/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { id, name: name || t };
}

function deriveExpectedResult({ bug, testName, rawError }) {
  const err = clean(rawError || '');
  // 1. Playwright expect() mismatch: "Expected: ... Received: ..."
  const expMatch = err.match(/Expected(?:\s+(?:substring|pattern))?:\s*(.+?)(?=\s+(?:Received|Timeout|Expected precision|Error:|Call log:)|$)/i);
  if (expMatch) {
    return `${testName} (Expected: ${expMatch[1].trim()})`;
  }
  // 2. Playwright TimeoutError waiting for locator
  const waitMatch = err.match(/waiting for\s+(.+?)(?=\s+to be\b|\s+- locator resolved|$)/i);
  if (waitMatch) {
    return `${testName} (Expected element: ${waitMatch[1].trim().slice(0, 120)})`;
  }
  // 3. Explicit "(expected ...)" or "instead of ..." in bug description
  const parenExp = bug.match(/\(expected\s+([^)]+)\)/i);
  if (parenExp) return `Expected ${parenExp[1].trim()}`;
  const insteadExp = bug.match(/instead of\s+([^.]+)/i);
  if (insteadExp) return `Should show/be ${insteadExp[1].trim()}`;
  // 4. Common system bug patterns
  if (/Empty SAVE.*(?:without|zero|no)\s+inline|silent fail/i.test(bug)) {
    return 'Empty SAVE should display inline helper text or toast error message for required fields.';
  }
  if (/accepted negative value/i.test(bug)) {
    return 'Numeric field should reject negative values.';
  }
  // 5. Fallback to the test case name which states the expected behavior
  return testName;
}

const add = (category, module, screen, bug, rawTitle, file, rawError = '') => {
  const key = [category, screen, bug].join('||');
  if (seen.has(key)) return;
  seen.add(key);
  const { id, name } = parseTestTitle(rawTitle);
  const expectedResult = deriveExpectedResult({ bug, testName: name, rawError });
  rows.push({
    Category: category,
    Module: module,
    'Screen Name': screen,
    'Test / ID': id,
    'Test Case Name': name,
    'Expected Result': expectedResult,
    'Bug Identified': bug,
    'Spec File': file,
  });
};

function walk(suite, file) {
  const f = suite.file || file;
  for (const spec of suite.specs || []) {
    const { module, screen: fileScreen } = moduleAndScreen(spec.file || f || '');
    for (const t of spec.tests || []) {
      const results = t.results || [];
      const last = results[results.length - 1] || {};
      const annotations = [...(t.annotations || []), ...results.flatMap((r) => r.annotations || [])];
      const bugs = annotations.filter((a) => /bug/i.test(a.type || '') || /SYSTEM BUG/i.test(a.description || ''));
      const failed = ['failed', 'timedOut', 'interrupted'].includes(last.status);

      if (bugs.length) {
        for (const b of bugs) {
          const desc = clean(b.description);
          // "[SYSTEM BUG][ID][Screen Name] message" -> use embedded screen when present
          const m = desc.match(/^\[SYSTEM BUG\]\[([^\]]*)\]\[([^\]]*)\]\s*(.*)$/i);
          add('Confirmed Bugs', module, m ? m[2] : fileScreen, m ? `${m[1] ? m[1] + ': ' : ''}${m[3]}` : desc, spec.title, spec.file);
        }
      } else if (failed) {
        const rawErr = clean(last.error?.message || (last.errors || [])[0]?.message || 'Test failed');
        const msg = rawErr.slice(0, 300);
        add('Failures to Triage', module, fileScreen, `${spec.title} - ${msg}`, spec.title, spec.file, rawErr);
      }
    }
  }
  for (const s of suite.suites || []) walk(s, f);
}
for (const s of report.suites || []) walk(s, s.file);

const order = { 'Confirmed Bugs': 0, 'Failures to Triage': 1 };
rows.sort((a, b) => order[a.Category] - order[b.Category] || a.Module.localeCompare(b.Module) || a['Screen Name'].localeCompare(b['Screen Name']));

const ws = XLSX.utils.json_to_sheet(rows);
ws['!cols'] = [{ wch: 20 }, { wch: 16 }, { wch: 36 }, { wch: 26 }, { wch: 55 }, { wch: 65 }, { wch: 100 }, { wch: 45 }];
ws['!autofilter'] = { ref: ws['!ref'] };
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Known Bugs');
XLSX.writeFile(wb, output);

const s = report.stats || {};
console.log(`Run: ${s.expected ?? '?'} passed, ${s.unexpected ?? '?'} failed, ${s.skipped ?? '?'} skipped, ${s.flaky ?? '?'} flaky`);
console.log(`Confirmed Bugs: ${rows.filter((r) => r.Category === 'Confirmed Bugs').length}`);
console.log(`Failures to Triage: ${rows.filter((r) => r.Category !== 'Confirmed Bugs').length}`);
console.log(`Written: ${output}`);
