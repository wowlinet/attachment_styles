import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { createJiti } from 'jiti';

const load = createJiti(import.meta.url, { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } });
const { parseCompletionJson } = load('@/lib/completion-json');
const { generatePaidReport } = load('@/lib/generate-paid-report');
const { fulfillOrder } = load('@/lib/report-fulfillment');

const answers = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i + 1, 3]));
const list = ['One', 'Two', 'Three', 'Four', 'Five'];
const card = { insight: 'Insight', action: 'Pause', say: 'Can we talk?', situation: 'After a pause',
  follow: 'I am back', alternative: 'Check in', title: 'Practice', exercise: 'Listen', reflection: 'What helped?' };
const complete = {
  relationship_blueprint: { title: 'Example', summary: 'Profile' },
  core_attachment_analysis: { overview: 'Overview' },
  key_patterns: list, strengths: list, emotional_triggers: list, blind_spots: list, protest_behaviors: list,
  communication_style: { description: 'Communication', needs: list, challenges: list },
  compatibility_analysis: { summary: 'Dynamics', best_matches: list, growth_matches: list, challenging_matches: list },
  relationship_red_flags: list, growth_roadmap: list, secure_attachment_plan: list, final_reflection: 'Reflection',
  guide: { tension: 'Balance', evidence: Array(3).fill(card), interventions: Array(4).fill(card),
    scenarios: Array(3).fill(card), scripts: Array(3).fill(card), reflections: list, days: Array(7).fill(card) },
};
const reply = (content = JSON.stringify(complete), finish_reason = 'stop') =>
  Response.json({ choices: [{ finish_reason, message: { content } }] });

Object.assign(process.env, {
  DEEPSEEK_API_KEY: 'mock', REPORT_ACCESS_SECRET: 'x'.repeat(32), REPORT_D1_API_SECRET: 'mock',
  REPORT_D1_WORKER_URL: 'https://storage.invalid', NEXT_PUBLIC_BASE_URL: 'https://test.invalid',
  REPORT_FROM_EMAIL: 'sender@example.invalid', REPORT_RESEND_API_KEY: 'mock',
});

test('repairs missing separators without editing quoted text or accepting truncated JSON', () => {
  const text = String.raw`{"a":"keep \"quote\" and }" "b":["text"] "c":{"d":"ok" "e":"ok"}}`;
  assert.deepEqual(parseCompletionJson(text, 'paid', 1), { a: 'keep "quote" and }', b: ['text'], c: { d: 'ok', e: 'ok' } });
  assert.throws(() => parseCompletionJson('{"secret": "private answer', 'paid', 1), /^SyntaxError: Invalid completion JSON$/);
});

test('transient and incomplete responses get one retry within the same timeout', async t => {
  const bad = [
    () => reply('{'), () => reply('{}', 'length'), () => reply(''),
    () => reply(JSON.stringify({ ...complete, guide: { ...complete.guide, days: [card] } })),
    () => reply(JSON.stringify({ ...complete, guide: undefined })),
    () => reply(JSON.stringify({ ...complete, strengths: [] })),
    () => reply(JSON.stringify({ ...complete, core_attachment_analysis: { overview: 'The tie is between two styles.' } })),
    () => Response.json({}, { status: 503 }), () => { throw new TypeError('fetch failed'); },
  ];
  for (const first of bad) {
    const signals = [];
    const mock = t.mock.method(globalThis, 'fetch', async (_, init) => {
      signals.push(init.signal);
      return signals.length === 1 ? first() : reply();
    });
    const report = await generatePaidReport(answers, 'space');
    assert.equal(report.guide.days.length, 7);
    assert.equal(report.guide.scripts.length, 3);
    assert.equal(signals.length, 2);
    assert.equal(signals[0], signals[1]);
    mock.mock.restore();
  }
});

test('bad JSON stays queued, and email retries reuse the saved report', async t => {
  let saved = null, generations = 0, emails = 0;
  const operations = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const host = new URL(url).hostname;
    if (host === 'api.deepseek.com') return ++generations <= 2 ? reply('invalid') : reply();
    if (host === 'api.resend.com') return new Response(null, { status: ++emails === 1 ? 503 : 200 });
    assert.equal(host, 'storage.invalid');
    const { operation, params } = JSON.parse(init.body);
    operations.push(operation);
    if (operation === 'claimDelivery') return Response.json([{ answers: JSON.stringify(answers), report: saved, email: 'reader@example.invalid' }]);
    if (operation === 'saveReport') saved = params[0];
    return Response.json([{}]);
  });
  await assert.rejects(fulfillOrder('test'), /Invalid report JSON/);
  assert.deepEqual(operations, ['claimDelivery', 'retryDelivery']);
  assert.equal(emails, 0);
  await assert.rejects(fulfillOrder('test'), /Report email failed/);
  assert.equal(JSON.parse(saved).guide.days.length, 7);
  await fulfillOrder('test');
  assert.equal(generations, 3);
  assert.equal(emails, 2);
  assert.equal(operations.filter(op => op === 'saveReport').length, 1);
  assert.equal(operations.at(-1), 'completeDelivery');
});

test('rate limiting defers to the queue instead of calling the provider twice', async t => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => Response.json({}, { status: 429 }));
  await assert.rejects(generatePaidReport(answers), /HTTP 429/);
  assert.equal(fetchMock.mock.callCount(), 1);
});
