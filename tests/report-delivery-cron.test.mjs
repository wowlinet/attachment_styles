import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../cloudflare/report-delivery/worker.mjs';

test('scheduled delivery posts only to the production endpoint and surfaces failed batches', async t => {
  const controller = { noRetry: t.mock.fn() };
  const env = { REPORT_CRON_SECRET: 'test-secret' };
  const responses = [Response.json({ checked: 0, failed: 0 }), new Response(null, { status: 401 }),
    new Response(null, { status: 302 }), new Response(null, { status: 503 }), Response.json({ checked: 1, failed: 1 })];
  const send = t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(url, 'https://attachmentstyles.io/api/internal/report-delivery');
    assert.equal(init.method, 'POST');
    assert.equal(init.redirect, 'manual');
    assert.equal(init.headers.Authorization, 'Bearer test-secret');
    return responses.shift();
  });
  await assert.rejects(worker.scheduled(controller, {}), /Missing/);
  await worker.scheduled(controller, env);
  await assert.rejects(worker.scheduled(controller, env), /401/);
  await assert.rejects(worker.scheduled(controller, env), /302/);
  await assert.rejects(worker.scheduled(controller, env), /503/);
  await assert.rejects(worker.scheduled(controller, env), /unsuccessful/);
  assert.equal(send.mock.callCount(), 5);
});
