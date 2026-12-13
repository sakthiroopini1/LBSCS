const { test: setup, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const authFile = path.resolve(__dirname, '../.auth/user.json');

function requireEnv(name) {
  const value = process.env[name];
  if (!value || !String(value).trim()) {
    throw new Error(`Missing required environment variable "${name}". Check your .env file.`);
  }
  return String(value).trim();
}

setup('authenticate once, enter Beta 2.0 (/v2/#/) and save storageState', async ({ page }) => {
  const loginUsername = requireEnv('LOGIN_USERNAME');
  const loginPassword = requireEnv('LOGIN_PASSWORD');
  const ssoUrl = requireEnv('SSO_URL');
  const appDashboardUrl = requireEnv('APP_DASHBOARD_URL');
  const betaRoot = requireEnv('BETA_ROOT_URL');

  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  // Reuse existing session if already valid
  if (fs.existsSync(authFile)) {
    try {
      const ctx = await page.context().browser().newContext({ storageState: authFile });
      const checkPage = await ctx.newPage();
      await checkPage.goto(betaRoot, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await checkPage.waitForTimeout(1500);
      const currentUrl = checkPage.url();
      const needsLogin =
        currentUrl.includes('sso.accozen.co.in') ||
        (await checkPage
          .getByRole('textbox', { name: 'Enter Username' })
          .isVisible({ timeout: 2000 })
          .catch(() => false));
      await ctx.close();
      if (!needsLogin && currentUrl.includes('/v2/#/')) {
        return;
      }
    } catch {
      // Proceed to fresh login
    }
  }

  await page.goto(ssoUrl, { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Enter Username' }).fill(loginUsername);
  await page.getByRole('textbox', { name: 'Enter Password' }).fill(loginPassword);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Open App' }).click();

  await page.goto(appDashboardUrl, { waitUntil: 'domcontentloaded' });

  const betaBtn = page.getByRole('button', { name: 'Switch to Beta 2.0 Version' });
  if (await betaBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await betaBtn.click();
    await page.waitForURL('**/v2/#/**', { timeout: 15000 });
  }

  await page.context().storageState({ path: authFile });
});
