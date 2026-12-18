import { createHmac, timingSafeEqual } from 'node:crypto';
import { isGoal, type Goal } from '@/lib/relationship-guide';
import type { AIInsightsPreview, PremiumReport } from '@/types';

export interface ReportOrder {
  id: string;
  email: string;
  answers: Record<number, number>;
  goal?: Goal;
  preview?: AIInsightsPreview;
  amount: number;
  currency: string;
  store_id: string;
  mode: 'test' | 'prod';
  provider_order_id: string | null;
  state: 'pending' | 'paid' | 'ready';
  report: PremiumReport | null;
  lease_until: string | null;
  delivered_at: string | null;
}

export function requiredEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing server configuration: ${name}`);
  return value;
}

export function siteUrl(path: string) {
  return new URL(path, requiredEnv('NEXT_PUBLIC_BASE_URL'));
}

export function validOrderId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id);
}

export function orderCookie(id: string) {
  return `report-order-${id}`;
}

export function orderToken(id: string, purpose: 'browser' | 'email') {
  const secret = requiredEnv('REPORT_ACCESS_SECRET');
  if (secret.length < 32) throw new Error('REPORT_ACCESS_SECRET is too short.');
  return createHmac('sha256', secret).update(`${purpose}:${id}`).digest('base64url');
}

export function matchesSecret(value: string | undefined | null, expected: string) {
  return !!value && Buffer.byteLength(value) === Buffer.byteLength(expected)
    && timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}

type OrderRow = Omit<ReportOrder, 'answers' | 'amount' | 'report'> & {
  answers: string;
  amount_cents: number;
  report: string | null;
};

async function ordersRequest<T>(operation: string, ...params: (string | number)[]) {
  const url = new URL('/orders', requiredEnv('REPORT_D1_WORKER_URL'));
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${requiredEnv('REPORT_D1_API_SECRET')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ operation, params }),
    signal: AbortSignal.timeout(8000),
    cache: 'no-store',
    redirect: 'error',
  });
  if (!response.ok) throw new Error(`Order storage failed (${response.status}).`);
  return await response.json() as T[];
}

async function readOrder(operation: string, ...params: string[]) {
  const [row] = await ordersRequest<OrderRow>(operation, ...params);
  if (!row) return undefined;

  const { answers, amount_cents, report, ...order } = row;
  // Keep the optional focus in the existing JSON column, outside the scored answers.
  const { goal, preview, ...responses } = JSON.parse(answers);
  return {
    ...order,
    amount: amount_cents / 100,
    answers: responses as ReportOrder['answers'],
    preview,
    goal: isGoal(goal) ? goal : undefined,
    report: report === null ? null : JSON.parse(report) as PremiumReport,
  };
}

export async function insertOrder(order: Pick<ReportOrder, 'id' | 'email' | 'answers' | 'goal' | 'preview' | 'amount' | 'currency' | 'store_id' | 'mode'>) {
  await ordersRequest('insertOrder', order.id, order.email, JSON.stringify({ ...order.answers, goal: order.goal, preview: order.preview }),
    Math.round(order.amount * 100), order.currency, order.store_id, order.mode);
}

export function findOrder(id: string) {
  return readOrder('findOrder', id);
}

export function recordPayment(id: string, providerOrderId: string) {
  return readOrder('recordPayment', providerOrderId, id);
}

export function claimDelivery(id: string, lease: string, now: string) {
  return readOrder('claimDelivery', lease, id, now);
}

export async function saveReport(id: string, lease: string, report: PremiumReport) {
  const [saved] = await ordersRequest('saveReport', JSON.stringify(report), id, lease);
  return !!saved;
}

export async function completeDelivery(id: string, lease: string, deliveredAt: string) {
  await ordersRequest('completeDelivery', deliveredAt, id, lease);
}

export async function retryDelivery(id: string, lease: string, retryAt: string) {
  await ordersRequest('retryDelivery', retryAt, id, lease);
}

export function pendingDeliveries() {
  return ordersRequest<Pick<ReportOrder, 'id'>>('pendingDeliveries', new Date().toISOString());
}
