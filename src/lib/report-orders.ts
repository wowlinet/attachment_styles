import { createHmac, timingSafeEqual } from 'node:crypto';
import type { PremiumReport } from '@/types';

export interface ReportOrder {
  id: string;
  email: string;
  answers: Record<number, number>;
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

async function ordersRequest(query: Record<string, string>, method = 'GET', body?: object) {
  const url = new URL('/rest/v1/report_orders', requiredEnv('REPORT_SUPABASE_URL'));
  url.search = new URLSearchParams(query).toString();
  const key = requiredEnv('REPORT_SUPABASE_SERVICE_ROLE_KEY');
  const response = await fetch(url, {
    method,
    body: body ? JSON.stringify(body) : undefined,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    signal: AbortSignal.timeout(8000),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Order storage failed (${response.status}).`);
  return await response.json() as ReportOrder[];
}

export async function insertOrder(order: Pick<ReportOrder, 'id' | 'email' | 'answers' | 'amount' | 'currency' | 'store_id' | 'mode'>) {
  await ordersRequest({}, 'POST', order);
}

export async function findOrder(id: string) {
  return (await ordersRequest({ id: `eq.${id}`, limit: '1' }))[0];
}

export async function updateOrder(id: string, filters: Record<string, string>, changes: Partial<ReportOrder>) {
  return (await ordersRequest({ id: `eq.${id}`, ...filters }, 'PATCH', changes))[0];
}

export async function pendingDeliveries() {
  return ordersRequest({
    state: 'in.(paid,ready)',
    delivered_at: 'is.null',
    or: `(lease_until.is.null,lease_until.lt.${new Date().toISOString()})`,
    order: 'created_at.asc',
    limit: '5',
  });
}
