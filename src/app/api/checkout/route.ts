import { TaxCategory, WaffoPancakeError } from '@waffo/pancake-ts';
import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { RELATIONSHIP_REPORT_PRODUCT } from '@/lib/product';
import { verifyPreview } from '@/lib/preview-signature';
import { isGoal } from '@/lib/relationship-guide';
import { isCompleteQuizAnswers } from '@/lib/quiz';
import { insertOrder, orderCookie, orderToken, requiredEnv, siteUrl } from '@/lib/report-orders';
import { waffoClient, waffoMode } from '@/lib/waffo';

const checkoutEnv = [
  'NEXT_PUBLIC_BASE_URL',
  'WAFFO_ENV',
  'WAFFO_MERCHANT_ID',
  'WAFFO_STORE_ID',
  'WAFFO_PRODUCT_ID',
  'WAFFO_PRIVATE_KEY',
  'REPORT_D1_WORKER_URL',
  'REPORT_D1_API_SECRET',
  'REPORT_ACCESS_SECRET',
  'DEEPSEEK_API_KEY',
  'REPORT_RESEND_API_KEY',
  'REPORT_FROM_EMAIL',
] as const;

export async function POST(request: Request) {
  const body: { email?: unknown; answers?: unknown; goal?: unknown; preview?: unknown; signature?: unknown } | null = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !isCompleteQuizAnswers(body?.answers)) {
    return NextResponse.json({ error: 'A completed quiz and a valid email are required.' }, { status: 400 });
  }

  if (body.goal !== undefined && !isGoal(body.goal)) {
    return NextResponse.json({ error: 'Invalid practice focus.' }, { status: 400 });
  }

  const missingEnv = checkoutEnv.filter(name => !process.env[name]?.trim());
  if (missingEnv.length) {
    console.error('[waffo:checkout] Missing server configuration:', missingEnv.join(', '));
    return NextResponse.json({ error: 'Checkout is currently unavailable. Please contact support if you need help purchasing a report.' }, { status: 503 });
  }

  let stage = 'configuration';
  try {
    const id = randomUUID();
    const callback = siteUrl(`/checkout/return?order=${id}`);
    const token = orderToken(id, 'browser');
    const mode = waffoMode();
    const storeId = requiredEnv('WAFFO_STORE_ID');
    const productId = requiredEnv('WAFFO_PRODUCT_ID');
    const client = waffoClient();
    const { price, currency } = RELATIONSHIP_REPORT_PRODUCT;

    stage = 'order-storage';
    await insertOrder({
      id, email, answers: body.answers, goal: body.goal,
      preview: verifyPreview(body.answers, body.preview, body.signature),
      amount: Number(price), currency, store_id: storeId, mode,
    });

    stage = 'waffo-session';
    const checkout = await client.checkout.authenticated.create({
      productId,
      currency,
      buyerIdentity: id,
      buyerEmail: email,
      orderMerchantExternalId: id,
      priceSnapshot: { amount: price, taxCategory: TaxCategory.DigitalGoods },
      successUrl: callback.href,
    }, { idempotencyKey: id });

    stage = 'checkout-url';
    const checkoutUrl = new URL(checkout.checkoutUrl);
    if (checkoutUrl.origin !== 'https://pancake.waffo.ai') {
      throw new Error('Unexpected checkout host.');
    }
    const response = NextResponse.json({ checkoutUrl: checkoutUrl.href }, {
      headers: { 'Cache-Control': 'no-store' },
    });
    response.cookies.set(orderCookie(id), token, {
      httpOnly: true, sameSite: 'lax', secure: callback.protocol === 'https:',
      path: '/', maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  } catch (error) {
    console.error('[waffo:checkout]', {
      stage,
      error: error instanceof Error ? error.name : 'Unknown error',
      ...(error instanceof WaffoPancakeError && { status: error.status }),
    });
    return NextResponse.json({ error: 'Checkout is temporarily unavailable. Please try again.' }, { status: 503 });
  }
}
