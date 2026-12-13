// End-to-end check of the finished workshop against a running light stack. CI runs it; you can too.
//   node scripts/smoke-test.mjs              three trips through the solution of block 3 (the trip app must run it)
//   node scripts/smoke-test.mjs generator N  the traffic generator has started N trips and finishes most of them
import { search, waitFor, startTrip, approveTrip, waitUntilCompleted, trip } from './screenshots/lib/c8.mjs';

const check = (ok, what) => {
  if (!ok) throw new Error(`Failed: ${what}`);
  console.log(`ok  ${what}`);
};
const pathOf = async (processInstanceKey) =>
  (await search('element-instances', { processInstanceKey }, 100)).map(e => e.elementId);

const [mode, count] = process.argv.slice(2);

if (mode === 'generator') {
  const trips = Number(count);
  const instances = await waitFor(`${trips} simulated trips`, async () => {
    const all = await search('process-instances', { processDefinitionId: 'business-trip-sim' }, 500);
    return all.length >= trips ? all : undefined;
  }, 120000);
  check(instances.length === trips, `the generator started ${trips} trips`);
  const finished = await waitFor('most simulated trips to finish', async () => {
    const done = await search('process-instances', { processDefinitionId: 'business-trip-sim', state: 'COMPLETED' }, 500);
    return done.length >= Math.floor(trips * 0.75) ? done : undefined;
  }, 240000);
  check(true, `${finished.length} of ${trips} simulated trips have finished`);
} else {
  await waitFor('the deployed process', async () =>
    (await search('process-definitions', { processDefinitionId: 'business-trip' })).length > 0, 120000);

  const vienna = await startTrip(trip('Vienna'));
  await approveTrip(vienna);
  await waitUntilCompleted(vienna);
  check((await pathOf(vienna)).includes('EndEvent_TripBooked'), 'an approved trip to Vienna ends in Trip booked');

  const paris = await startTrip(trip('Paris'));
  await approveTrip(paris);
  await waitUntilCompleted(paris);
  const parisPath = await pathOf(paris);
  check(parisPath.includes('Task_CancelFlight') && parisPath.includes('EndEvent_TripCancelled'),
    'an approved trip to Paris cancels the flight and ends in Trip cancelled');

  const lisbon = await startTrip(trip('Lisbon'));
  await approveTrip(lisbon, false);
  await waitUntilCompleted(lisbon);
  check((await pathOf(lisbon)).includes('EndEvent_TripRejected'), 'a rejected trip ends in Trip rejected');
}
