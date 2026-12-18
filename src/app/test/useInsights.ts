import { useEffect, useState } from 'react';
import { isCompletePreview, normalizeAIInsights } from '@/lib/insights-preview';
import { isCompleteQuizAnswers, quizResultMatchesAnswers } from '@/lib/quiz';
import type { AIInsightsPreview, QuizResult } from '@/types';

export const STORED_AI_INSIGHTS_KEY = 'attachmentStyleAIInsights';

function cachedPreview(key: string) {
  try {
    const cached = JSON.parse(localStorage.getItem(STORED_AI_INSIGHTS_KEY) ?? 'null');
    if (cached?.key !== key) return null;
    const preview = normalizeAIInsights(cached.preview);
    return preview && isCompletePreview(preview) && typeof cached.signature === 'string' ? { preview, signature: cached.signature as string } : null;
  } catch {
    return null;
  }
}

export function useInsights(result: QuizResult | null, answers: Record<number, number>, enabled: boolean) {
  const [snapshot, setSnapshot] = useState<{ key: string; preview: AIInsightsPreview; signature?: string }>();
  const key = JSON.stringify([result?.date, answers]);
  const current = snapshot?.key === key ? snapshot : undefined;
  const insights = current?.preview ?? null;
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const eligible = isCompleteQuizAnswers(answers) && quizResultMatchesAnswers(result, answers);

  useEffect(() => {
    if (!enabled) {
      setSnapshot(undefined);
      setLoading(true);
      return;
    }
    if (!eligible) {
      setLoading(false);
      return;
    }
    const cached = cachedPreview(key);
    if (cached) {
      setSnapshot({ key, ...cached });
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      if (signal.aborted) return;
      setLoading(true);
      try {
        const response = await fetch('/api/ai-insights', {
          method: 'POST', signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ result, answers }),
        });
        if (!response.ok) return;
        const { aiInsights, signature } = await response.json();
        const preview = normalizeAIInsights(aiInsights);
        if (signal.aborted || !preview) return;
        setSnapshot({ key, preview, signature });
        if (isCompletePreview(preview)) {
          localStorage.setItem(STORED_AI_INSIGHTS_KEY, JSON.stringify({ key, preview, signature }));
        }
      } catch {
        // Templates stay usable on network errors. Storage errors do not discard live insights.
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }
    // Let a discarded Strict Mode mount cancel before starting a paid request.
    void Promise.resolve().then(load);
    return () => controller.abort();
  }, [result, answers, eligible, attempt, enabled, key]);

  return {
    insights, loading, eligible, signature: current?.signature,
    incomplete: !isCompletePreview(insights),
    retry: () => setAttempt(n => n + 1),
  };
}
