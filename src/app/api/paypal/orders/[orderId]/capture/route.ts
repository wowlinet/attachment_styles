import { NextResponse } from 'next/server';
import { capturePayPalOrder } from '@/lib/paypal';

const PAYPAL_ORDER_ID_PATTERN = /^[A-Z0-9]{8,32}$/i;

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;

  if (!PAYPAL_ORDER_ID_PATTERN.test(orderId)) {
    return NextResponse.json({ error: 'Invalid PayPal order ID.' }, { status: 400 });
  }

  try {
    const order = await capturePayPalOrder(orderId);

    if (order.status !== 'COMPLETED') {
      return NextResponse.json(
        { error: 'Payment has not been completed.', status: order.status },
        { status: 409 }
      );
    }

    return NextResponse.json({ id: order.id, status: order.status });
  } catch (error) {
    console.error('[paypal:capture-order]', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Unable to capture the PayPal payment.',
      },
      { status: 502 }
    );
  }
}
