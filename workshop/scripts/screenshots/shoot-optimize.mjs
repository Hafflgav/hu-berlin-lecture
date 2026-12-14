// Screenshots of Optimize for block 4 and of the batch retry (extra E3), against the stack with Optimize
// after the traffic generator has run. Usage: node shoot-optimize.mjs <out dir>
import { optimizeSession, c8Session, shooter, OPTIMIZE } from './lib/browser.mjs';
import { BASE } from './lib/c8.mjs';

const [outDir] = process.argv.slice(2);
const PROCESS = 'Business trip (simulated)';

// Optimize's report setup: every dropdown sits in a row that starts with its label.
async function setupDropdown(page, label) {
  const fields = page.locator('main button.cds--list-box__field');
  for (let i = 0; i < await fields.count(); i++) {
    const rowLabel = await fields.nth(i).evaluate(button => {
      let el = button;
      for (let k = 0; k < 6 && el; k++) {
        el = el.parentElement;
        const text = (el.innerText || '').trim();
        if (text.includes('\n')) return text.split('\n')[0].trim();
      }
      return '';
    });
    if (rowLabel === label) return fields.nth(i);
  }
  throw new Error(`No dropdown "${label}"`);
}

async function pickProcess(page) {
  await page.getByText('Select process').click();
  await page.getByRole('combobox').first().click();
  await page.getByRole('option', { name: PROCESS }).click();
  await page.mouse.click(900, 760); // closes the popover
  await page.waitForTimeout(3000);
}

{
  const { browser, page } = await optimizeSession();
  const shot = shooter(page, outDir);
  try {
    await page.goto(`${OPTIMIZE}/#/`);
    await page.getByRole('link', { name: PROCESS }).waitFor();
    await shot('4-optimize-home');

    await page.goto(`${OPTIMIZE}/#/dashboard/instant/business-trip-sim/`);
    await page.waitForLoadState('networkidle');
    await shot('4-optimize-instant', { settle: 5000 });
    const bottlenecks = page.locator('.react-grid-item', { hasText: 'Bottlenecks in the process ended in the last 6 months' });
    await bottlenecks.scrollIntoViewIfNeeded();
    await shot('4-optimize-bottlenecks', { locator: bottlenecks, settle: 3000 });

    await page.goto(`${OPTIMIZE}/#/analysis`);
    await page.waitForLoadState('networkidle');
    await pickProcess(page);
    await shot('4-optimize-heatmap');
    await page.getByRole('row', { name: /Book hotel/ }).getByRole('button', { name: 'View details' }).click();
    await page.getByText('Common significant variables').waitFor();
    await page.mouse.move(10, 890);
    await page.evaluate(() => document.activeElement?.blur()); // hides the tooltip of the focused close button
    await shot('4-optimize-task-analysis', { settle: 2500 });

    // report: trips by destination, then only those that ran "Cancel flight"
    await page.goto(`${OPTIMIZE}/#/collections`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    await page.getByText('Create new', { exact: true }).click();
    await page.locator('li[role=menuitem]', { hasText: 'Report' }).first().click();
    const modal = page.locator('.cds--modal-container', { hasText: 'Create new report' });
    await modal.locator('input[role=combobox]').first().click();
    // The process list is a multi-select. A click while it still loads gets lost, and the report then has no
    // data source: tick the process until its checkbox shows it.
    const option = page.getByRole('option', { name: PROCESS });
    const ticked = async () => (await option.locator('.cds--checkbox-label').getAttribute('data-contained-checkbox-state')) === 'true';
    for (let attempt = 1; !(await ticked()); attempt++) {
      if (attempt > 3) throw new Error(`Could not pick ${PROCESS} for the report`);
      await option.click();
      await page.waitForTimeout(1000);
    }
    await modal.getByText('Create new report', { exact: true }).click(); // closes the list, keeps the pick
    await page.getByRole('button', { name: 'Blank report' }).click();
    await page.getByRole('link', { name: 'Create report' }).click();
    await page.waitForLoadState('networkidle');
    await page.getByText(PROCESS, { exact: true }).first().waitFor(); // the new report's data source
    await page.waitForTimeout(1500);
    await page.locator('main input[type=text]').first().fill('Cancelled trips by destination');
    await (await setupDropdown(page, 'View')).click();
    await page.getByText('Process instance', { exact: true }).last().click();
    await page.waitForTimeout(1200);
    await (await setupDropdown(page, 'Group by')).click();
    await page.getByText('Variable', { exact: true }).last().hover();
    await page.getByText('destination', { exact: true }).last().click();
    await page.waitForTimeout(1200);
    await (await setupDropdown(page, 'Visualization')).click();
    await page.getByText('Bar chart', { exact: true }).last().click();
    await page.getByRole('button', { name: 'Filters' }).click();
    await page.locator('xpath=//*[normalize-space(text())="Filter process instances"]/ancestor::*[.//button][1]//button[starts-with(normalize-space(.),"Add")]').last().click();
    await page.getByText('Flow node execution', { exact: true }).last().click();
    const dialog = page.locator('.cds--modal-container').last();
    await dialog.locator('[data-element-id="Task_CancelFlight"]').last().click();
    await shot('4-optimize-filter');
    await dialog.getByRole('button', { name: 'Add filter' }).click();
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await page.getByText(/Displaying data from \d+ of \d+ instances/).first().waitFor();
    await shot('4-optimize-report', { settle: 3000 });
  } finally {
    await browser.close();
  }
}

{
  const { browser, page } = await c8Session();
  const shot = shooter(page, outDir);
  try {
    await page.goto(`${BASE}/operate/processes?process=business-trip-sim&version=1&incidents=true`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    await page.locator('thead input[type=checkbox]').first().check({ force: true });
    await shot('e3-operate-batch-retry');
    await page.getByRole('button', { name: 'Retry', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Apply' }).click();
    await page.waitForTimeout(3000);
  } finally {
    await browser.close();
  }
}
