// Screenshots of Tasklist and Operate for blocks 1 to 3, against the local light stack.
// Usage: node shoot-web.mjs <block1|block1-operate|block2|block3> <out dir> <state file>
// block1-operate only takes the Operate pictures of block 1, to resume a failed run.
// The state file carries the process instance keys from one block to the next.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { c8Session, shooter } from './lib/browser.mjs';
import { BASE, search, waitFor, startTrip, approveTrip, incidentOf, waitUntilCompleted, trip, api } from './lib/c8.mjs';

const [step, outDir, stateFile] = process.argv.slice(2);
const state = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, 'utf8')) : {};
const save = () => writeFileSync(stateFile, JSON.stringify(state, null, 2));
const { browser, page } = await c8Session();
const shot = shooter(page, outDir);

let introSeen = false;

async function openInstance(key) {
  await page.goto(`${BASE}/operate/processes/${key}`);
  await page.waitForLoadState('networkidle');
  if (!introSeen) {
    // Operate 8.10 explains its new instance page once per browser profile
    const gotIt = page.getByRole('button', { name: 'Got it' });
    await gotIt.waitFor({ timeout: 8000 }).then(() => gotIt.click(), () => {});
    introSeen = true;
  }
  await page.waitForTimeout(1500);
}

async function showIncidents() {
  // the Incidents tab opens by itself when the trip has one; expand the row for the error message
  await page.getByRole('button', { name: 'Expand current row' }).first().click();
  await page.waitForTimeout(1200);
}

async function showVariables(filter) {
  await page.getByText('Variables', { exact: true }).first().click();
  if (filter) await page.getByPlaceholder('Search variables by name').fill(filter);
  await page.waitForTimeout(1500);
}

try {
  if (step === 'block1') {
    // start a trip from the start form
    await page.goto(`${BASE}/tasklist/processes`);
    await page.waitForLoadState('networkidle');
    const intro = page.getByRole('button', { name: 'Continue' });
    if (await intro.isVisible().catch(() => false)) await intro.click();
    await page.getByRole('button', { name: /Start process/ }).first().click();
    const form = page.getByRole('dialog');
    await form.getByLabel('Your name').fill('Robin Example');
    await form.getByText('Select', { exact: true }).click();
    await page.getByText('Engineering', { exact: true }).last().click();
    await form.getByPlaceholder('Search').fill('Vien');
    await page.getByText('Vienna', { exact: true }).last().click();
    await form.getByLabel('Nights').fill('3');
    await form.getByLabel('Estimated costs').fill('840');
    await shot('1-tasklist-start-form', { clip: { x: 300, y: 150, width: 840, height: 600 } });
    await form.getByRole('button', { name: 'Start process' }).click();
    const instance = await waitFor('the new trip', async () =>
      (await search('process-instances', { processDefinitionId: 'business-trip', state: 'ACTIVE' }))[0]);
    state.approved = instance.processInstanceKey;

    // approve it in the task list
    await page.goto(`${BASE}/tasklist`);
    await page.waitForLoadState('networkidle');
    await page.getByText('Approve trip').first().click();
    await page.getByRole('button', { name: 'Assign to me' }).click();
    await page.getByRole('button', { name: 'Unassign' }).waitFor();
    const approve = page.getByLabel('I approve this trip');
    await waitFor('the form to become editable', async () => (await approve.getAttribute('readonly')) === null);
    await approve.check();
    await shot('1-tasklist-task');
    await page.getByRole('button', { name: /Complete/ }).click();
    await page.waitForTimeout(1500);

    // a second trip that nobody approves: it waits in "Approve trip" with the 2-day timer
    state.waiting = await startTrip(trip('Lisbon', { employee: 'Kim Example', department: 'Sales' }));
    save();
  }

  if (step === 'block1' || step === 'block1-operate') {
    // the stub of "Book hotel" fails three times, 10 s apart
    await incidentOf(state.approved);
    await openInstance(state.approved);
    await showIncidents();
    await shot('1-operate-incident');
    await openInstance(state.waiting);
    await showVariables();
    await shot('1-operate-waiting');
    save();
  }

  if (step === 'block2') {
    // the app now runs the finished worker: retry the incident from block 1
    await openInstance(state.approved);
    await showIncidents();
    await page.getByRole('button', { name: 'Retry Incident' }).first().hover(); // highlights the icon the text points to
    await shot('2-operate-retry');
    await page.getByRole('button', { name: 'Retry Incident' }).first().click();
    await waitUntilCompleted(state.approved);
    await openInstance(state.approved);
    await showVariables('BookingId');
    await shot('2-operate-booked');

    // Paris has no room: the BPMN error is not caught yet
    state.paris = await startTrip(trip('Paris', { employee: 'Sam Example', department: 'Marketing' }));
    await approveTrip(state.paris);
    const incident = await incidentOf(state.paris);
    console.log('  incident:', incident.errorType, incident.errorMessage);
    await openInstance(state.paris);
    await showIncidents();
    await shot('2-operate-unhandled-error');
    save();
  }

  if (step === 'block3') {
    // cancel the stuck Paris trip of block 2
    await openInstance(state.paris);
    await page.getByRole('button', { name: /^Cancel Instance/ }).first().click();
    await page.getByRole('button', { name: 'Apply', exact: true }).waitFor();
    await shot('3-operate-cancel');
    await page.getByRole('button', { name: 'Apply', exact: true }).click();
    await waitFor('the cancellation', async () =>
      (await search('process-instances', { processInstanceKey: state.paris }))[0]?.state === 'TERMINATED');

    // a new Paris trip runs into the boundary event, and the flight gets cancelled
    state.paris2 = await startTrip(trip('Paris', { employee: 'Sam Example', department: 'Marketing' }));
    await approveTrip(state.paris2);
    await waitUntilCompleted(state.paris2);
    const elements = await search('element-instances', { processInstanceKey: state.paris2 });
    console.log('  path:', elements.map(e => `${e.elementId}:${e.state}`).join(', '));
    await openInstance(state.paris2);
    await shot('3-operate-compensated');

    // extra E1: a destination the airline does not know, fixed in Operate
    state.atlantis = await startTrip(trip('Atlantis', { employee: 'Alex Example', department: 'Finance' }));
    await approveTrip(state.atlantis);
    await incidentOf(state.atlantis);
    await openInstance(state.atlantis);
    await showVariables();
    await page.locator('button[aria-label="Edit variable destination"]').click();
    await page.getByRole('row', { name: /destination/ }).first().locator('[contenteditable=true]').first().click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.type('"Lisbon"');
    await shot('e1-operate-edit-variable');
    await page.locator('button[aria-label="Save variable"]').click();
    await waitFor('the new destination', async () =>
      (await search('variables', { processInstanceKey: state.atlantis, name: 'destination' }))[0]?.value === '"Lisbon"');
    await page.locator(`button[aria-label="Retry Instance ${state.atlantis}"]`).click();
    await waitUntilCompleted(state.atlantis);
    save();
  }
} finally {
  await browser.close();
}
