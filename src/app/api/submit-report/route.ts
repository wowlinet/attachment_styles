import { NextResponse } from 'next/server';
import { QuizSnapshot } from '@/types';
import {
  calculateResult,
  isCompleteQuizAnswers,
} from '@/lib/quiz';

const GAS_URL =
  'https://script.google.com/macros/s/AKfycbwC6aL39YD3ym27t01aS5TnbCb947MJtepGf8romn1shMXKhY7UXqTQ0g4JqOHaarx1Rw/exec';

interface SubmitReportRequestBody {
  email?: string;
  snapshot?: QuizSnapshot;
}

interface SubmitReportResponse {
  success?: boolean;
  error?: string;
  [key: string]: unknown;
}

function isQuizSnapshot(value: unknown): value is QuizSnapshot {
  if (!value || typeof value !== 'object') return false;

  const snapshot = value as Partial<QuizSnapshot>;
  const scores = snapshot.scores;

  return (
    snapshot.quizeType === 'attachment_style' &&
    snapshot.version === 'v1' &&
    ['secure', 'anxious', 'avoidant', 'fearful'].includes(
      snapshot.primaryType || ''
    ) &&
    !!scores &&
    typeof scores.secure === 'number' &&
    typeof scores.anxious === 'number' &&
    typeof scores.avoidant === 'number' &&
    typeof scores.fearful === 'number' &&
    isCompleteQuizAnswers(snapshot.answers)
  );
}

export async function POST(request: Request) {
  let body: SubmitReportRequestBody;

  try {
    body = (await request.json()) as SubmitReportRequestBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const email = body.email?.trim();
  const snapshot = body.snapshot;

  if (
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !isQuizSnapshot(snapshot)
  ) {
    return NextResponse.json(
      { error: 'A valid email and quiz snapshot are required.' },
      { status: 400 }
    );
  }

  try {
    const verifiedResult = calculateResult(snapshot.answers);
    const snapshotMatches =
      snapshot.primaryType === verifiedResult.style &&
      snapshot.scores.secure === verifiedResult.scores.secure &&
      snapshot.scores.anxious === verifiedResult.scores.anxious &&
      snapshot.scores.avoidant === verifiedResult.scores.avoidant &&
      snapshot.scores.fearful === verifiedResult.scores.fearful;

    if (!snapshotMatches) {
      return NextResponse.json(
        { error: 'The quiz snapshot is inconsistent.' },
        { status: 400 }
      );
    }

    const payload = {
      email,
      snapshot,
      quiz_snapshot: snapshot
    };

    let response: Response | null = null;
    let lastFetchError: unknown;

    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        response = await fetch(GAS_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
        break;
      } catch (error) {
        lastFetchError = error;

        if (attempt === 2) {
          throw error;
        }
      }
    }

    if (!response) {
      throw lastFetchError instanceof Error
        ? lastFetchError
        : new Error('Failed to connect to Google Apps Script.');
    }

    const rawText = await response.text();
    let result: SubmitReportResponse;

    try {
      result = JSON.parse(rawText) as SubmitReportResponse;
    } catch {
      result = {
        success: response.ok,
        error: response.ok ? undefined : rawText || 'Submit failed'
      };
    }

    if (!response.ok || !result.success) {
      return NextResponse.json(
        { error: result.error || 'Submit failed.' },
        { status: response.ok ? 502 : response.status }
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to submit relationship report request.';
    const cause =
      error instanceof Error && 'cause' in error
        ? String((error as Error & { cause?: unknown }).cause)
        : undefined;

    const isTimeout = message.includes('fetch failed') || cause?.includes('ConnectTimeoutError');

    if (isTimeout) {
      return NextResponse.json(
        {
          error:
            'The report service took too long to respond. Please try again in a moment.'
        },
        { status: 504 }
      );
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
