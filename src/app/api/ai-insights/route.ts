import { signPreview } from '@/lib/preview-signature';
import { NextResponse } from 'next/server';
import {
  AI_INSIGHTS_SYSTEM_PROMPT,
  buildAIInsightsPayload,
  buildAIInsightsUserPrompt
} from '@/lib/ai-insights';
import { isCompleteQuizAnswers, quizResultMatchesAnswers, calculateResult } from '@/lib/quiz';
import { parseCompletionJson } from '@/lib/completion-json';
import { normalizeAIInsights } from '@/lib/insights-preview';
import { QuizResult } from '@/types';

interface AIInsightsRouteBody {
  result?: QuizResult;
  answers?: Record<number, number>;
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

const DEEPSEEK_ENDPOINT = 'https://api.deepseek.com/chat/completions';

export async function POST(request: Request) {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  const model = process.env.DEEPSEEK_MODEL || 'deepseek-chat';

  if (!apiKey) {
    return NextResponse.json(
      { error: 'DEEPSEEK_API_KEY is not configured on the server.' },
      { status: 500 }
    );
  }

  let body: AIInsightsRouteBody;

  try {
    body = (await request.json()) as AIInsightsRouteBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const result = body?.result;
  const answers = body?.answers;

  if (!isCompleteQuizAnswers(answers) || !quizResultMatchesAnswers(result, answers)) {
    return NextResponse.json(
      { error: 'A complete quiz and matching result are required.' },
      { status: 400 }
    );
  }

  try {
    const promptPayload = buildAIInsightsPayload(calculateResult(answers), answers);
    const signal = AbortSignal.timeout(30_000);
    for (let attempt = 1; attempt <= 2; attempt++) {
      const response = await fetch(DEEPSEEK_ENDPOINT, {
        method: 'POST',
        signal,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          thinking: { type: 'disabled' },
          messages: [
            { role: 'system', content: AI_INSIGHTS_SYSTEM_PROMPT },
            { role: 'user', content: buildAIInsightsUserPrompt(promptPayload) }
          ],
          response_format: { type: 'json_object' },
          temperature: attempt === 1 ? 0.3 : 0,
          max_tokens: 1100
        })
      });

      const responseText = await response.text();
      let data: DeepSeekChatCompletionResponse;

      try {
        data = JSON.parse(responseText) as DeepSeekChatCompletionResponse;
      } catch {
        return NextResponse.json(
          { error: `DeepSeek returned an unreadable response (status ${response.status}).` },
          { status: 502 }
        );
      }

      if (!response.ok) {
        const message =
          typeof data?.error?.message === 'string'
            ? data.error.message
            : `DeepSeek request failed with status ${response.status}.`;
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
          { error: 'DeepSeek response was truncated before the JSON payload finished.' },
          { status: 502 }
        );
      }

      let parsed: unknown;
      try {
        parsed = parseCompletionJson(content, 'preview', attempt);
      } catch {
        if (attempt === 1 && !signal.aborted) continue;
        return NextResponse.json({ error: 'DeepSeek returned invalid JSON content.' }, { status: 502 });
      }

      const aiInsights = normalizeAIInsights(parsed);
      if (!aiInsights) break;
      return NextResponse.json({ aiInsights, signature: signPreview(answers, aiInsights) }, { headers: { 'Cache-Control': 'no-store' } });
    }
    return NextResponse.json({ error: 'DeepSeek returned an unexpected insights payload.' }, { status: 502 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to generate AI insights.';

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
