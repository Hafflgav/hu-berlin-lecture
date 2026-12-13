import { chromium } from 'playwright';
import { BASE } from './c8.mjs';

export const OPTIMIZE = process.env.OPTIMIZE_URL ?? 'http://localhost:8083';

async function newPage() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  return { browser, page };
}

// Operate and Tasklist share one login on the local stack (demo/demo).
export async function c8Session() {
  const { browser, page } = await newPage();
  await page.goto(`${BASE}/operate`);
  await page.getByPlaceholder('Username').fill('demo');
  await page.getByPlaceholder('Password').fill('demo');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL(url => !url.pathname.includes('login'));
  await page.waitForLoadState('networkidle');
  return { browser, page };
}

// Optimize logs in through Keycloak (demo/demo).
export async function optimizeSession() {
  const { browser, page } = await newPage();
  await page.goto(OPTIMIZE);
  await page.getByLabel('Username or email').fill('demo');
  await page.getByLabel('Password').fill('demo');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForLoadState('networkidle');
  return { browser, page };
}

export function shooter(page, outDir) {
  return async (name, options = {}) => {
    await page.waitForTimeout(options.settle ?? 1200);
    const path = `${outDir}/${name}.png`;
    if (options.locator) await options.locator.screenshot({ path });
    else await page.screenshot({ path, clip: options.clip, fullPage: options.fullPage });
    console.log('  wrote', path);
  };
}
