import { Buffer } from 'node:buffer';
import { timingSafeEqual } from 'node:crypto';

const deliverable = `state IN ('paid', 'ready') AND delivered_at IS NULL
  AND (lease_until IS NULL OR lease_until < ?)`;

// Only these operations are exposed. SQL and WHERE clauses never come from the caller.
const statements = {
  insertOrder: `INSERT INTO report_orders (id, email, answers, amount_cents, currency, store_id, mode)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
  findOrder: 'SELECT * FROM report_orders WHERE id = ?',
  recordPayment: `UPDATE report_orders SET state = 'paid', provider_order_id = ?
    WHERE id = ? AND state = 'pending' RETURNING *`,
  claimDelivery: `UPDATE report_orders SET lease_until = ?
    WHERE id = ? AND ${deliverable} RETURNING *`,
  saveReport: `UPDATE report_orders SET report = ?, state = 'ready'
    WHERE id = ? AND lease_until = ? AND state = 'paid' RETURNING id`,
  completeDelivery: `UPDATE report_orders SET delivered_at = ?, lease_until = NULL
    WHERE id = ? AND lease_until = ? AND state = 'ready'`,
  retryDelivery: `UPDATE report_orders SET lease_until = ?
    WHERE id = ? AND lease_until = ? AND delivered_at IS NULL`,
  pendingDeliveries: `SELECT id FROM report_orders WHERE ${deliverable}
    ORDER BY created_at ASC, id ASC LIMIT 5`,
};

function authorized(request, secret) {
  const authorization = request.headers.get('authorization');
  if (!authorization?.startsWith('Bearer ')) return false;

  const actual = Buffer.from(authorization.slice(7));
  const expected = Buffer.from(secret);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

const worker = {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/orders') return new Response(null, { status: 404 });
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }
    if (!env.REPORT_D1_API_SECRET || env.REPORT_D1_API_SECRET.length < 32) {
      return new Response(null, { status: 503 });
    }
    if (!authorized(request, env.REPORT_D1_API_SECRET)) return new Response(null, { status: 401 });
    if (!env.DB) {
      console.error('[report-orders] Missing D1 binding: DB');
      return new Response(null, { status: 503 });
    }

    const body = await request.json().catch(() => null);
    if (typeof body?.operation !== 'string' || !Object.hasOwn(statements, body.operation) ||
        !Array.isArray(body.params) || !body.params.every(value => typeof value === 'string' || Number.isSafeInteger(value))) {
      return new Response(null, { status: 400 });
    }

    try {
      const result = await env.DB.prepare(statements[body.operation]).bind(...body.params).all();
      if (!result.success) throw new Error('D1 query failed.');
      return Response.json(result.results, { headers: { 'Cache-Control': 'no-store' } });
    } catch {
      console.error('[report-orders] D1 operation failed:', body.operation);
      return new Response(null, { status: 503 });
    }
  },
};

export default worker;
