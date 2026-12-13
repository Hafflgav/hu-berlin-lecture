// Small client for the Orchestration Cluster REST API (/v2) of the local stack (no authentication).
export const BASE = process.env.C8_URL ?? 'http://localhost:8080';

export async function api(path, body, method = body === undefined ? 'GET' : 'POST') {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${text}`);
  return text ? JSON.parse(text) : {};
}

export const search = async (entity, filter = {}, limit = 100) =>
  (await api(`/v2/${entity}/search`, { filter, page: { limit } })).items;

export async function waitFor(what, check, timeoutMs = 60000) {
  const end = Date.now() + timeoutMs;
  for (;;) {
    const value = await check().catch(() => undefined);
    if (value) return value;
    if (Date.now() > end) throw new Error(`Timed out waiting for ${what}`);
    await new Promise(r => setTimeout(r, 500));
  }
}

export const latestVersion = async (processId) =>
  Math.max(0, ...(await search('process-definitions', { processDefinitionId: processId })).map(d => d.version));

export const startTrip = async (variables) =>
  (await api('/v2/process-instances', { processDefinitionId: 'business-trip', variables })).processInstanceKey;

export async function approveTrip(processInstanceKey, approved = true) {
  const task = await waitFor('the approval task', async () =>
    (await search('user-tasks', { processInstanceKey, state: 'CREATED' }))[0]);
  await api(`/v2/user-tasks/${task.userTaskKey}/assignment`, { assignee: 'demo', allowOverride: true });
  await api(`/v2/user-tasks/${task.userTaskKey}/completion`, { variables: { approved } });
}

export const incidentOf = (processInstanceKey) =>
  waitFor('an incident', async () => (await search('incidents', { processInstanceKey, state: 'ACTIVE' }))[0], 90000);

export const instanceState = async (processInstanceKey) =>
  (await search('process-instances', { processInstanceKey }))[0]?.state;

export const waitUntilCompleted = (processInstanceKey) =>
  waitFor('the instance to complete', async () => (await instanceState(processInstanceKey)) === 'COMPLETED', 90000);

export const trip = (destination, extra = {}) => ({
  employee: 'Robin Example', department: 'Engineering', destination,
  travelClass: 'Economy', nights: 3, estimatedCosts: 840, ...extra,
});
