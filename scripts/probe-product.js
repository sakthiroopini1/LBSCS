const { chromium } = require('@playwright/test');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ storageState: '.auth/user.json', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(8000);
  console.log('URL', page.url());
  console.log('BODY', (await page.locator('body').innerText()).slice(0, 400));
  await page.screenshot({ path: 'scripts/probe.png' });
  await page.getByRole('heading', { name: /Product Add/i }).first().waitFor({ timeout: 30000 });
  const cb = page.getByRole('checkbox');
  console.log('checkboxes', await cb.evaluateAll(els => els.map(e => e.name || e.id || e.parentElement.innerText)));
  await page.getByText('Track Stock').first().click();
  await page.waitForTimeout(1000);
  const fields = await page.locator('main input, main textarea, main [role=combobox]').evaluateAll(els =>
    els.map(e => `${e.tagName}|${e.type}|${e.id}|${e.placeholder}|${e.getAttribute('aria-label')}`));
  console.log(fields.join('\n'));
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
