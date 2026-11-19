import { after, NextRequest, NextResponse } from 'next/server';
import { attemptFulfillment } from '@/lib/report-fulfillment';
import { findOrder, matchesSecret, orderCookie, orderToken, siteUrl, validOrderId } from '@/lib/report-orders';
import { calculateResult } from '@/lib/quiz';

export const maxDuration = 120;

type Context = { params: Promise<{ id: string }> };

async function readOrder(request: NextRequest, id: string, linkToken?: string) {
  const headers = { 'Cache-Control': 'private, no-store' };
  if (!validOrderId(id)) return NextResponse.json({ error: 'Order not found.' }, { status: 404, headers });

  const token = orderToken(id, 'browser');
  const hasCookie = matchesSecret(request.cookies.get(orderCookie(id))?.value, token);
  const hasEmailLink = matchesSecret(linkToken, orderToken(id, 'email'));
  if (!hasCookie && !hasEmailLink) {
    return NextResponse.json({ error: 'Order not found. Open the private link in your delivery email.' }, { status: 404, headers });
  }

  const order = await findOrder(id);
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404, headers });

  if (order.state !== 'pending' && !order.delivered_at &&
      (!order.lease_until || Date.parse(order.lease_until) < Date.now())) {
    after(() => attemptFulfillment(id));
  }

  const report = request.nextUrl.searchParams.get('view') === 'report' && order.state === 'ready'
    ? { report: order.report, quizResult: calculateResult(order.answers) }
    : {};
  const response = NextResponse.json({ state: order.state, ...report }, { headers });
  if (hasEmailLink) {
    response.cookies.set(orderCookie(id), token, {
      httpOnly: true, sameSite: 'lax', secure: siteUrl('/').protocol === 'https:',
      path: '/', maxAge: 60 * 60 * 24 * 30,
    });
  }
  return response;
}

export async function GET(request: NextRequest, { params }: Context) {
  return readOrder(request, (await params).id);
}

export async function POST(request: NextRequest, { params }: Context) {
  const body = await request.json().catch(() => null);
  return readOrder(request, (await params).id, typeof body?.token === 'string' ? body.token : undefined);
}
