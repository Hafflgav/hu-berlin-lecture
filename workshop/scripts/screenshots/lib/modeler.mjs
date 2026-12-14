// Drives VS Code with the Miragon BPMN Modeler extension, for the Modeler pictures of blocks 0, 1 and 3.
// VS Code runs in a throwaway profile (settings, extensions and a fake HOME in one folder), so your own
// VS Code, its settings and its extensions stay untouched.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { _electron as electron } from 'playwright';

export const VSCODE = process.env.VSCODE ?? '/Applications/Visual Studio Code.app/Contents/MacOS/Code';

// Keeps the pictures calm: no welcome page, walkthrough, tips, trust prompt, update or chat UI.
const SETTINGS = {
  'workbench.colorTheme': 'Light Modern',
  'workbench.startupEditor': 'none',
  'workbench.welcomePage.walkthroughs.openOnInstall': false,
  'workbench.tips.enabled': false,
  'update.mode': 'none',
  'update.showReleaseNotes': false,
  'extensions.autoUpdate': 'off',
  'extensions.autoCheckUpdates': false,
  'extensions.ignoreRecommendations': true,
  'security.workspace.trust.enabled': false,
  'window.restoreWindows': 'none',
  'telemetry.telemetryLevel': 'off',
  'chat.disableAIFeatures': true,
  'workbench.secondarySideBar.defaultVisibility': 'hidden',
  // a change that was not saved must not come back with the next start (see also the Backups folder below)
  'files.hotExit': 'off',
};

export const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// The modeler, its properties panel and the Deploy view are webviews: frames of their own.
export async function frameWith(win, selector, timeoutMs = 20000) {
  for (const end = Date.now() + timeoutMs; ; await sleep(250)) {
    for (const frame of win.frames()) {
      if (await frame.locator(selector).count().catch(() => 0)) return frame;
    }
    if (Date.now() > end) throw new Error(`No webview shows ${selector}`);
  }
}

// Opens the workspace folder and the diagram in it; returns the window and the modeler's frame.
export async function openVSCode(profileDir, workspace, diagram) {
  mkdirSync(`${profileDir}/user/User`, { recursive: true });
  mkdirSync(`${profileDir}/home/.vscode`, { recursive: true });
  writeFileSync(`${profileDir}/user/User/settings.json`, JSON.stringify(SETTINGS, null, 2));
  writeFileSync(`${profileDir}/home/.vscode/argv.json`, JSON.stringify({ 'enable-crash-reporter': false }));
  // VS Code backs up unsaved editors and restores them after a hard stop: each start shows what is on disk
  rmSync(`${profileDir}/user/Backups`, { recursive: true, force: true });
  const app = await electron.launch({
    executablePath: VSCODE,
    args: [`--user-data-dir=${profileDir}/user`, `--extensions-dir=${profileDir}/ext`, '--use-inmemory-secretstorage',
      '--force-device-scale-factor=2', workspace, diagram],
    // VS Code writes to ~/.vscode and other folders in HOME, whatever the user data dir says
    env: { ...process.env, HOME: `${profileDir}/home` },
    timeout: 60000,
  });
  const win = await app.firstWindow();
  try {
    win.setDefaultTimeout(15000);
    await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setBounds({ x: 0, y: 0, width: 1440, height: 900 }));
    await win.locator('.monaco-workbench').waitFor();
    const canvas = '[data-element-id="Task_ApproveTrip"]';
    let modeler = await frameWith(win, canvas, 20000).catch(() => null);
    if (!modeler) {
      // The first start of a new profile opens the file before VS Code knows the extension's editor: XML text.
      await runCommand(win, 'View: Reopen Editor With...');
      await win.locator('.quick-input-widget .monaco-list-row', { hasText: 'BPMN Modeler' }).first().click();
      modeler = await frameWith(win, canvas, 60000);
    }
    await sleep(3500); // the status bar item "Element templates (0)" goes away after 3 seconds
    return { app, win, modeler };
  } catch (e) {
    await win.screenshot({ path: `${profileDir}/failure.png` }).catch(() => {});
    await closeVSCode(app);
    throw new Error(`${e.message} (see ${profileDir}/failure.png)`);
  }
}

// Runs a command from the Command Palette, and refuses to run anything but the command asked for.
export async function runCommand(win, title) {
  const input = win.locator('.quick-input-widget .quick-input-box input');
  for (let attempt = 1; ; attempt++) {
    // F1 reaches the workbench reliably only when the focus is not inside a webview (the modeler, its panels)
    await win.evaluate(() => { if (document.activeElement?.tagName === 'IFRAME') document.activeElement.blur(); });
    await win.keyboard.press('F1');
    if (await input.waitFor({ state: 'visible', timeout: 3000 }).then(() => true, () => false)) break;
    if (attempt === 3) throw new Error(`The Command Palette did not open for "${title}"`);
  }
  await input.fill(`>${title}`);
  await sleep(600);
  const rows = win.locator('.quick-input-widget .monaco-list-row');
  const labels = await rows.evaluateAll(els => els.map(e => (e.querySelector('.label-name') ?? e).innerText.replace(/\s+/g, ' ').trim()));
  const index = labels.indexOf(title);
  if (index < 0) {
    await win.keyboard.press('Escape');
    throw new Error(`The Command Palette has no "${title}", only ${JSON.stringify(labels)}`);
  }
  await rows.nth(index).click();
  await sleep(600);
}

// No toasts, tooltips or hover effects in the picture.
export async function calm(win) {
  await runCommand(win, 'Notifications: Clear All Notifications');
  await win.mouse.move(1430, 450);
  await sleep(800);
}

export async function selectElement(modeler, id) {
  await modeler.locator(`[data-element-id="${id}"]`).first().click();
  await sleep(700);
}

export async function expandGroup(modeler, title) {
  const header = modeler.locator('.bio-properties-panel-group-header', {
    has: modeler.locator('.bio-properties-panel-group-header-title', { hasText: new RegExp(`^${title}$`) }),
  }).first();
  if (!((await header.getAttribute('class')) ?? '').includes('open')) await header.click();
  await sleep(500);
}

// A click on the panel header takes the focus out of the field just filled in, without a tooltip.
export const blur = (modeler) => modeler.locator('.bio-properties-panel-header').first().click();

// The error and warning counts next to "Lint" at the bottom of the canvas, as "errors warnings".
export async function lintCounts(modeler) {
  const chips = await modeler.locator('button').evaluateAll(buttons => buttons
    .map(b => b.innerText.replace(/\s+/g, ' ').trim()).filter(t => /^\d+ \d+$/.test(t)));
  if (chips.length !== 1) throw new Error(`Expected one lint count chip, found ${JSON.stringify(chips)}`);
  return chips[0];
}

// Linting runs a moment after each change: waits up to 10 seconds for the counts the docs name.
export async function expectLint(modeler, expected) {
  let counts;
  for (const end = Date.now() + 10000; Date.now() < end; await sleep(500)) {
    counts = await lintCounts(modeler);
    if (counts === expected) { console.log(`  lint: ${counts}`); return; }
  }
  const issues = await modeler.locator('.bjsl-overlay').evaluateAll(els => els.map(e => e.textContent.replace(/\s+/g, ' ').trim()));
  throw new Error(`Lint shows "${counts}", the docs say "${expected}". On the canvas: ${JSON.stringify(issues)}`);
}

// The Deploy view: the rocket in the activity bar, shown while a diagram is open.
export async function openDeployView(win) {
  await win.locator('.activitybar .action-item [aria-label^="Deploy"]').first().click();
  const deploy = await frameWith(win, '#deploy-btn');
  await sleep(1000);
  return deploy;
}

export async function chooseTarget(deploy, name) {
  if (await deploy.locator('#target-select').inputValue() !== name) {
    await deploy.locator('#target-select').selectOption(name);
    await sleep(1500);
  }
}

// "+" next to "Include additional files": a multi-select quick pick, filtered as the docs say.
export async function addFiles(win, deploy, names, filter) {
  await deploy.locator('#add-files-btn').click();
  const picker = win.locator('.quick-input-widget');
  await picker.waitFor({ state: 'visible' });
  await sleep(800);
  await picker.locator('.quick-input-box input').fill(filter);
  await sleep(800);
  for (const name of names) {
    await picker.locator('.monaco-list-row', { hasText: name }).first()
      .locator('.quick-input-list-checkbox, input[type=checkbox], .monaco-custom-toggle').first().click();
    await sleep(300);
  }
  await picker.locator('.monaco-button', { hasText: /^OK$/ }).first().click();
  await sleep(1000);
  const listed = await deploy.locator('#file-list li').allInnerTexts();
  for (const name of names) {
    if (!listed.some(text => text.includes(name))) throw new Error(`${name} is not in the file list: ${listed}`);
  }
}

// Folds sections of the Deploy view, so target, files, Deploy and the result fit in one picture.
export async function foldSections(deploy, sections) {
  for (const section of sections) {
    const header = deploy.locator(`.section-header[data-section="${section}"]`);
    if ((await header.getAttribute('aria-expanded')) === 'true') await header.click();
    await sleep(300);
  }
  await deploy.evaluate(() => window.scrollTo(0, 0));
}

// Clicks Deploy and waits for the view's verdict; fails on anything but success.
export async function deployNow(deploy) {
  await deploy.locator('#deploy-btn').click();
  // The banner says "Deploying..." at once; the result replaces it with the class success or error.
  const banner = deploy.locator('#status-banner.success, #status-banner.error');
  await banner.waitFor({ state: 'visible', timeout: 30000 });
  const text = (await banner.innerText()).replace(/\s+/g, ' ').trim();
  if (!/succeeded/.test(text)) throw new Error(`Deploy failed: ${text}`);
  console.log(`  ${text}`);
}

// Closes VS Code without a "save changes?" dialog getting in the way.
export async function closeVSCode(app) {
  const pid = app.process().pid;
  await Promise.race([app.close().catch(() => {}), sleep(8000)]);
  try { process.kill(pid, 'SIGKILL'); } catch { /* already gone */ }
}
