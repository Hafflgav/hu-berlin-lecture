// Screenshots of the BPMN Modeler (the Miragon extension in VS Code) for blocks 0, 1 and 3. It deploys through the
// Deploy view, the way the block pages describe it, so each run also tests that path against the engine.
// Usage: node shoot-modeler.mjs <block0|block1|block3> <workspace> <out dir> <profile dir>
// The workspace must be a scratch copy of the workshop folder: block1 changes and saves the model there.
import {
  openVSCode, closeVSCode, calm, sleep, runCommand, selectElement, expandGroup, blur, expectLint,
  openDeployView, chooseTarget, addFiles, foldSections, deployNow,
} from './lib/modeler.mjs';
import { api, latestVersion, search, waitFor } from './lib/c8.mjs';

const [step, workspace, outDir, profileDir] = process.argv.slice(2);
const diagram = `${workspace}/trip-app/src/main/resources/process/business-trip.bpmn`;
const { app, win, modeler } = await openVSCode(profileDir, workspace, diagram);

const snap = async (name) => {
  await win.mouse.move(1430, 450);
  await sleep(800);
  await win.screenshot({ path: `${outDir}/${name}.png` });
  console.log('  wrote', `${outDir}/${name}.png`);
};
const shot = async (name) => {
  await calm(win);
  await snap(name);
};
const expectVersion = (version) => waitFor(`business-trip version ${version} on the engine`,
  async () => (await latestVersion('business-trip')) === version, 30000);

async function deploy(prepare = async () => {}) {
  const view = await openDeployView(win);
  await chooseTarget(view, 'local');
  await prepare(view);
  await deployNow(view);
  return view;
}

try {
  if (step === 'block0') {
    await expectLint(modeler, '0 1');
    await shot('0-modeler-project');
    await deploy(async (view) => {
      await addFiles(win, view, ['approve-trip.form', 'request-trip.form'], 'form');
      await foldSections(view, ['connection', 'authentication']);
    });
    await shot('0-modeler-deploy');
    await expectVersion(1);
    const [definition] = await search('process-definitions', { processDefinitionId: 'business-trip' });
    const startForm = await api(`/v2/process-definitions/${definition.processDefinitionKey}/form`);
    if (startForm.formId !== 'request-trip') throw new Error(`The start form is missing: ${JSON.stringify(startForm)}`);
  }

  if (step === 'block1') {
    await runCommand(win, 'View: Show Explorer');
    await expectLint(modeler, '0 1');
    await runCommand(win, 'Problems: Focus on Problems View');
    await calm(win);
    // the list a hover over the warning mark shows, pinned with a click
    await modeler.locator('.djs-overlay-linting .bjsl-icon-warning').first().click();
    await sleep(700);
    await snap('1-modeler-warning');
    await runCommand(win, 'View: Hide Panel');
    await selectElement(modeler, 'Task_ApproveTrip');
    await expandGroup(modeler, 'Form');
    await modeler.locator('select#bio-properties-panel-formType').selectOption({ label: 'Camunda Form' });
    await sleep(500);
    await modeler.locator('input#bio-properties-panel-formId').fill('approve-trip');
    await blur(modeler);
    await modeler.getByRole('button', { name: 'Close form preview' }).waitFor(); // the preview opens by itself
    await expectLint(modeler, '0 0');
    await shot('1-modeler-form');
    await runCommand(win, 'File: Save');
    await deploy();
    await expectVersion(2);
  }

  if (step === 'block3') {
    await runCommand(win, 'View: Show Explorer');
    await expectLint(modeler, '0 0');
    await selectElement(modeler, 'BoundaryEvent_NoHotel');
    await expandGroup(modeler, 'Error');
    await blur(modeler);
    await shot('3-modeler-boundary');
    await selectElement(modeler, 'EndEvent_TripCancelled');
    await expandGroup(modeler, 'Compensation');
    await shot('3-modeler-end-event');
    await deploy();
    await expectVersion(3);
  }
} finally {
  await closeVSCode(app);
}
