import { after } from 'next/server';
import { verifyWebhook, type WebhookEventData, WebhookEventType } from '@waffo/pancake-ts';
import { attemptFulfillment } from '@/lib/report-fulfillment';
import { findOrder, recordPayment, requiredEnv, validOrderId } from '@/lib/report-orders';
import { waffoMode } from '@/lib/waffo';

export const maxDuration = 120;

function cents(value: unknown) {
  if (typeof value !== 'string' || !/^\d+(\.\d{1,2})?$/.test(value)) return NaN;
  return Math.round(Number(value) * 100);
}

export async function POST(request: Request) {
  const signature = request.headers.get('x-waffo-signature');
  if (!signature) return new Response('Missing signature', { status: 401 });

  const mode = waffoMode();
  let event;
  try {
    event = verifyWebhook<WebhookEventData>(await request.text(), signature, { environment: mode });
  } catch {
    return new Response('Invalid signature', { status: 401 });
  }

  if (event.storeId !== requiredEnv('WAFFO_STORE_ID') || event.mode !== mode ||
      event.eventType !== WebhookEventType.OrderCompleted) {
    return new Response('OK');
  }

  const data = event.data;
  const id = data.orderMerchantExternalId;
  if (!id || !validOrderId(id)) return new Response('OK');

  try {
    const order = await findOrder(id);
    if (!order || order.mode !== event.mode || order.store_id !== event.storeId) return new Response('OK');

    const subtotal = cents(data.listPrice?.subtotal ?? data.subtotal);
    const total = cents(data.listPrice?.total ?? data.total);
    const charged = cents(data.chargedAmount ?? data.amount);
    if (!data.orderId || (data.orderStatus && data.orderStatus !== 'completed') ||
        (data.paymentStatus && data.paymentStatus !== 'succeeded') ||
        data.currency !== order.currency || subtotal !== Math.round(order.amount * 100) ||
        total !== subtotal + cents(data.listPrice?.taxAmount ?? data.taxAmount) || charged !== total) {
      console.error('[waffo:webhook] Payment details did not match order', id);
      return new Response('Order mismatch', { status: 409 });
    }

    const paid = order.state === 'pending'
      ? await recordPayment(id, data.orderId)
      : order;
    // Only the atomic pending -> paid transition returns a row on concurrent webhooks.
    if (order.state === 'pending' && paid?.mode === 'prod') {
      console.info(JSON.stringify({ event: 'purchase_completed', value: paid.amount, currency: paid.currency }));
    }
    const confirmed = paid ?? await findOrder(id);
    if (confirmed?.provider_order_id !== data.orderId) {
      return new Response('Order mismatch', { status: 409 });
    }
    if (!confirmed.delivered_at) after(() => attemptFulfillment(id));
    return new Response('OK');
  } catch {
    return new Response('Unable to record payment', { status: 503 });
  }
}
