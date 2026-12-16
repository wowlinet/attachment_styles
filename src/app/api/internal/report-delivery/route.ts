import { fulfillOrder } from '@/lib/report-fulfillment';
import { matchesSecret, pendingDeliveries, requiredEnv } from '@/lib/report-orders';

export const maxDuration = 120;

export async function POST(request: Request) {
  if (!matchesSecret(request.headers.get('authorization'), `Bearer ${requiredEnv('REPORT_CRON_SECRET')}`)) {
    return new Response('Unauthorized', { status: 401 });
  }
  const orders = await pendingDeliveries();
  const outcomes = await Promise.allSettled(orders.map(({ id }) => fulfillOrder(id)));
  const failed = outcomes.filter(outcome => outcome.status === 'rejected').length;
  return Response.json({ checked: orders.length, failed }, { status: failed ? 503 : 200 });
}
