import { NextResponse } from 'next/server';
import {
  buildPremiumReportPayload,
  buildPremiumReportUserPrompt,
  normalizePremiumReport,
  PREMIUM_REPORT_SYSTEM_PROMPT
} from '@/lib/premium-report';
import { verifyPaidReportOrder } from '@/lib/paypal';
import {
  calculateResult,
  isCompleteQuizAnswers,
  isQuizResult,
  quizResultMatchesAnswers,
} from '@/lib/quiz';
import { QuizResult } from '@/types';

interface PremiumReportRouteBody {
  result?: QuizResult;
  answers?: Record<number, number>;
  paypalOrderId?: string;
}

interface DeepSeekChatCompletionResponse {
  choices?: Array<{
    finish_reason?: string;
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
}

export async function POST(request: Request) {
  const apiKey = process.env.DEEPSEEK_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'DEEPSEEK_API_KEY is not configured on the server.' },
      { status: 500 }
    );
  }

  let body: PremiumReportRouteBody;

  try {
    body = (await request.json()) as PremiumReportRouteBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const result = body.result;
  const answers = body.answers;
  const paypalOrderId = body.paypalOrderId?.trim();

  if (
    !isQuizResult(result) ||
    !isCompleteQuizAnswers(answers) ||
    !quizResultMatchesAnswers(result, answers) ||
    !paypalOrderId
  ) {
    return NextResponse.json(
      { error: 'A completed PayPal order, quiz result, and answers are required.' },
      { status: 400 }
    );
  }

  try {
    const verifiedResult = calculateResult(answers);
    const isPaidOrder = await verifyPaidReportOrder({
      orderId: paypalOrderId,
      result: verifiedResult,
      answers,
    });

    if (!isPaidOrder) {
      return NextResponse.json(
        { error: 'The PayPal payment could not be verified for this report.' },
        { status: 402 }
      );
    }

    const promptPayload = buildPremiumReportPayload(verifiedResult, answers);

    if (promptPayload.full_user_answers.length === 0) {
      return NextResponse.json(
        { error: 'No valid quiz answers were found for the premium report.' },
        { status: 400 }
      );
    }

    const userPrompt = buildPremiumReportUserPrompt(promptPayload);

    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
        thinking: { type: 'disabled' },
        messages: [
          { role: 'system', content: PREMIUM_REPORT_SYSTEM_PROMPT },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 3000
      })
    });

    let data: DeepSeekChatCompletionResponse;

    try {
      data = await response.json();
    } catch (error) {
      throw error;
    }

    if (!response.ok) {
      const message =
        typeof data?.error?.message === 'string'
          ? data.error.message
          : 'DeepSeek request failed.';
      return NextResponse.json({ error: message }, { status: response.status });
    }

    const finishReason = data?.choices?.[0]?.finish_reason;
    const content = data?.choices?.[0]?.message?.content;

    if (typeof content !== 'string' || !content.trim()) {
      return NextResponse.json(
        { error: 'DeepSeek returned an empty response.' },
        { status: 502 }
      );
    }

    if (finishReason === 'length') {
      return NextResponse.json(
        { error: 'DeepSeek response was truncated before the premium report JSON finished.' },
        { status: 502 }
      );
    }

    let parsed: unknown;

    try {
      parsed = JSON.parse(content);
    } catch {
      return NextResponse.json(
        { error: 'DeepSeek returned invalid JSON content.' },
        { status: 502 }
      );
    }

    const premiumReport = normalizePremiumReport(parsed);

    if (!premiumReport) {
      return NextResponse.json(
        { error: 'DeepSeek returned an unexpected premium report payload.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ premiumReport });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to generate premium report.';

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
