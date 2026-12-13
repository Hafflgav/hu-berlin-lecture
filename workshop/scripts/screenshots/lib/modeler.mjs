import { _electron as electron } from 'playwright';

export const MODELER = process.env.MODELER
  ?? '/Applications/Camunda Modeler.app/Contents/MacOS/Camunda Modeler';

// Opens the Desktop Modeler with a throwaway profile, so no settings of your own Modeler get in the way.
// It skips the download of the connector templates: their "Element templates updated" toast would sit in the pictures.
export async function openModeler(userDataDir, files) {
  const app = await electron.launch({
    executablePath: MODELER,
    // with "=true": a bare flag would take the next argument, the file, as its value
    args: [`--user-data-dir=${userDataDir}`, '--disable-connector-templates=true', ...files],
    timeout: 60000,
  });
  const win = await app.firstWindow();
  win.setDefaultTimeout(10000);
  await app.evaluate(({ BrowserWindow }) => { const w = BrowserWindow.getAllWindows()[0]; w.setSize(1440, 900); w.center(); });
  await win.waitForTimeout(4000);
  // First start: privacy dialog. Switch everything off, the profile is thrown away anyway.
  if (await win.getByText('Privacy Preferences').isVisible().catch(() => false)) {
    for (const label of ['Enable Error Reports', 'Enable Usage Statistics', 'Enable Update Checks']) {
      const box = win.getByLabel(label);
      if (await box.isChecked().catch(() => false)) await box.uncheck({ force: true });
    }
    await win.getByRole('button', { name: 'Save' }).click();
    await win.waitForTimeout(800);
  }
  const tip = win.getByText('Panel toggle buttons');
  if (await tip.isVisible().catch(() => false)) {
    await tip.locator('xpath=ancestor::*[.//button][1]').getByRole('button').first().click().catch(() => {});
  }
  // Close the Variables panel, so the properties panel gets the room.
  const variables = win.locator('xpath=//*[normalize-space(text())="Variables"]/ancestor::*[.//button][1]')
    .getByRole('button', { name: 'Close panel' }).first();
  if (await variables.isVisible().catch(() => false)) await variables.click().catch(() => {});
  await win.waitForTimeout(500);
  return { app, win };
}

// Key presses sent over the DevTools protocol never reach the native menu, so click menu items directly.
export async function menuClick(app, ...path) {
  const result = await app.evaluate(({ Menu, BrowserWindow }, path) => {
    let items = Menu.getApplicationMenu().items;
    let item;
    for (const label of path) {
      item = items.find(i => i.label.replace(/&/g, '') === label);
      if (!item) return `missing "${label}" in ${items.map(i => i.label).join(', ')}`;
      items = item.submenu ? item.submenu.items : [];
    }
    item.click(undefined, BrowserWindow.getAllWindows()[0]);
    return 'ok';
  }, path);
  if (result !== 'ok') throw new Error(result);
}

export async function deployProject(win) {
  await win.getByRole('button', { name: 'Open project deployment' }).click();
  await win.waitForTimeout(600);
  await win.getByRole('button', { name: 'Deploy project' }).last().click();
  await win.getByText('Project deployed').waitFor({ timeout: 30000 });
}

export async function expandGroup(win, title) {
  const header = win.locator('.bio-properties-panel-group-header', { hasText: new RegExp(`^${title}$`) }).first();
  if ((await header.getAttribute('class'))?.includes('open')) return;
  await header.click();
  await win.waitForTimeout(400);
}

// Closes the app without the "save changes?" dialog getting in the way.
export async function closeModeler(app) {
  const pid = app.process().pid;
  await Promise.race([app.close().catch(() => {}), new Promise(r => setTimeout(r, 5000))]);
  try { process.kill(pid, 'SIGKILL'); } catch { /* already gone */ }
}
