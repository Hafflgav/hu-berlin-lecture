// Screenshots of the Desktop Modeler for blocks 0, 1 and 3.
// Usage: node shoot-modeler.mjs <block0|block1|block3> <process folder> <out dir> <profile dir>
// The process folder must be a copy: block1 changes and saves the model there.
import { openModeler, closeModeler, menuClick, deployProject, expandGroup } from './lib/modeler.mjs';

const [step, processDir, outDir, profileDir] = process.argv.slice(2);
const { app, win } = await openModeler(profileDir, [`${processDir}/business-trip.bpmn`]);
const shot = async (name, clip) => {
  await win.waitForTimeout(1000);
  await win.screenshot({ path: `${outDir}/${name}.png`, clip });
  console.log('  wrote', `${outDir}/${name}.png`);
};
const select = async (id) => {
  await win.locator(`[data-element-id="${id}"]`).first().click();
  await win.waitForTimeout(600);
};
// a click on the panel header takes the focus out of the field just filled in, without a tooltip
const blur = () => win.locator('.bio-properties-panel-header').first().click();

try {
  if (step === 'block0') {
    await shot('0-modeler-project');
    await win.getByRole('button', { name: 'Open project deployment' }).click();
    await shot('0-modeler-deploy', { x: 0, y: 560, width: 760, height: 308 });
    await win.getByRole('button', { name: 'Deploy project' }).last().click();
    await win.getByText('Project deployed').waitFor({ timeout: 30000 });
    await shot('0-modeler-deployed', { x: 0, y: 560, width: 760, height: 308 });
  }

  if (step === 'block1') {
    await win.getByRole('button', { name: /^\d+\s+\d+$/ }).first().click(); // the problems counter
    await shot('1-modeler-warning', { x: 0, y: 120, width: 1160, height: 748 });
    await select('Task_ApproveTrip');
    await expandGroup(win, 'Form');
    await win.locator('select#bio-properties-panel-formType').selectOption({ label: 'Camunda Form' });
    await win.getByLabel('Form ID').fill('approve-trip');
    await blur();
    await shot('1-modeler-form');
    await menuClick(app, 'File', 'Save File');
    await win.waitForTimeout(800);
    await deployProject(win);
  }

  if (step === 'block3') {
    await select('BoundaryEvent_NoHotel');
    await expandGroup(win, 'Error');
    await blur();
    await shot('3-modeler-boundary');
    await select('EndEvent_TripCancelled');
    await expandGroup(win, 'Compensation');
    await shot('3-modeler-end-event');
    await deployProject(win);
  }
} finally {
  await closeModeler(app);
}
