import { TaxCategory } from '@waffo/pancake-ts';
import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { RELATIONSHIP_REPORT_PRODUCT } from '@/lib/product';
import { isCompleteQuizAnswers } from '@/lib/quiz';
import { insertOrder, orderCookie, orderToken, requiredEnv, siteUrl } from '@/lib/report-orders';
import { waffoClient, waffoMode } from '@/lib/waffo';

export async function POST(request: Request) {
  const body: { email?: unknown; answers?: unknown } | null = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !isCompleteQuizAnswers(body?.answers)) {
    return NextResponse.json({ error: 'A completed quiz and a valid email are required.' }, { status: 400 });
  }

  try {
    const id = randomUUID();
    const callback = siteUrl(`/checkout/return?order=${id}`);
    const token = orderToken(id, 'browser');
    const mode = waffoMode();
    const storeId = requiredEnv('WAFFO_STORE_ID');
    const productId = requiredEnv('WAFFO_PRODUCT_ID');
    const client = waffoClient();
    const { price, currency } = RELATIONSHIP_REPORT_PRODUCT;

    // Check fulfillment configuration before accepting a payment.
    for (const name of ['DEEPSEEK_API_KEY', 'REPORT_RESEND_API_KEY', 'REPORT_FROM_EMAIL']) {
      requiredEnv(name);
    }

    await insertOrder({
      id, email, answers: body.answers,
      amount: Number(price), currency, store_id: storeId, mode,
    });

    const checkout = await client.checkout.authenticated.create({
      productId,
      currency,
      buyerIdentity: id,
      buyerEmail: email,
      orderMerchantExternalId: id,
      priceSnapshot: { amount: price, taxCategory: TaxCategory.DigitalGoods },
      successUrl: callback.href,
    }, { idempotencyKey: id });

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
    console.error('[waffo:checkout]', error instanceof Error ? error.name : 'Unknown error');
    return NextResponse.json({ error: 'Checkout is temporarily unavailable. Please try again.' }, { status: 503 });
  }
}
