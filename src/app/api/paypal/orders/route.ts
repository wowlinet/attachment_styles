import { NextResponse } from 'next/server';
import { createPayPalOrder } from '@/lib/paypal';
import {
  calculateResult,
  isCompleteQuizAnswers,
  isQuizResult,
  quizResultMatchesAnswers,
} from '@/lib/quiz';
import { QuizResult } from '@/types';

interface CreateOrderBody {
  result?: QuizResult;
  answers?: Record<number, number>;
}

export async function POST(request: Request) {
  let body: CreateOrderBody;

  try {
    body = (await request.json()) as CreateOrderBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (
    !isQuizResult(body.result) ||
    !isCompleteQuizAnswers(body.answers) ||
    !quizResultMatchesAnswers(body.result, body.answers)
  ) {
    return NextResponse.json(
      { error: 'A completed quiz is required before purchasing this report.' },
      { status: 400 }
    );
  }

  try {
    const verifiedResult = calculateResult(body.answers);
    const configuredBaseUrl =
      process.env.NEXT_PUBLIC_BASE_URL || new URL(request.url).origin;
    const order = await createPayPalOrder({
      result: verifiedResult,
      answers: body.answers,
      baseUrl: configuredBaseUrl.replace(/\/$/, ''),
    });

    if (!order.id) {
      throw new Error('PayPal did not return an order ID.');
    }

    return NextResponse.json({ id: order.id });
  } catch (error) {
    console.error('[paypal:create-order]', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Unable to create the PayPal order.',
      },
      { status: 502 }
    );
  }
}
